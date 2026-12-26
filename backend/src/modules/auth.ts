import { BadRequestException, Body, Controller, Delete, Get, Headers, HttpCode, HttpException, Injectable, Ip, Logger, NotFoundException, Post, Put, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { randomBytes, randomInt } from 'node:crypto';
import { config } from '../config.js';
import { checkTotp, decrypt, encrypt, hashPassword, newSecret, passwordMatches, sha256 } from '../common/crypto.js';
import { Str } from '../common/fields.js';
import { audit, Caller, IdParam, Limit, Me, Public } from '../common/http.js';
import { notify, sendLoginCode, staffTarget } from './notifications.js';
import { blocked } from '../common/operations.js';
import { LoginCodes, out, Roles, Sessions, Users } from '../models/index.js';

/** Sends login codes. The last one is kept in memory for the tests, never in the database. */
@Injectable()
export class SmsSender {
  readonly sent = new Map<string, string>();
  async code(mobile: string, code: string) { if (!config.production) this.sent.set(mobile, code); await sendLoginCode(mobile, code); }
}
class StaffLogin { @Str({ example: 'owner@test.local' }) email: string; @Str({ max: 200 }) password: string; }
class MfaCode { @Str({ max: 2000 }) mfaToken: string; @Str({ example: '123456', max: 20, description: 'From the authenticator app, or a recovery code' }) code: string; }
class CodeRequest { @Str({ example: '+919876543210', pattern: /^\+91[6-9][0-9]{9}$/ }) mobile: string; }
class CodeCheck extends CodeRequest { @Str({ example: '123456', pattern: /^[0-9]{6}$/ }) code: string; }
class RefreshRequest { @Str() refreshToken: string; }
class PasswordChange { @Str({ max: 200 }) current: string; @Str({ min: 12, max: 200 }) next: string; }
class Code { @Str({ pattern: /^[0-9]{6}$/ }) code: string; }

@Injectable()
export class AuthService {
  constructor(private readonly jwt: JwtService, private readonly sms: SmsSender) {}

  private readonly log = new Logger('Login');
  private failed = async (u: any) => {
    const n: any = await Users.findByIdAndUpdate(u._id, { $inc: { failedLogins: 1 } }, { returnDocument: 'after' }).lean();
    if (n.failedLogins < config.maxFailed) return;
    await Users.updateOne({ _id: u._id }, { failedLogins: 0, lockedUntil: new Date(Date.now() + config.lockMinutes * 60_000) });
    await notify('STAFF_SECURITY', [staffTarget(u)], { what: `your login was locked for ${config.lockMinutes} minutes after ${config.maxFailed} wrong tries` });
    this.log.warn(`Login ${u._id} locked for ${config.lockMinutes} minutes after ${config.maxFailed} wrong tries`);
  };
  private refuseLocked(u: any) { if (u?.lockedUntil > new Date()) throw new HttpException(`Too many wrong tries. Try again in ${Math.ceil((u.lockedUntil.getTime() - Date.now()) / 60_000)} minutes`, 423); }

  async staff(email: string, password: string, ip: string, device?: string) {
    const u: any = await Users.findOne({ email: email.toLowerCase(), role: { $ne: 'PATIENT' }, status: 'ACTIVE' }).lean();
    this.refuseLocked(u);
    if (!(await passwordMatches(password, u?.passwordHash))) { if (u) await this.failed(u); throw new UnauthorizedException('Wrong email or password'); }
    const step = u.mfa?.enabledAt ? 'CODE' : config.mfaRoles.includes(u.role) || (await Roles.exists({ _id: u.role, needsMfa: true })) ? 'SETUP' : null;
    if (!step) return this.open(u, ip, device);
    const mfaToken = await this.jwt.signAsync({ sub: String(u._id), purpose: 'mfa' }, { expiresIn: 600 });
    return step === 'CODE' ? { mfa: 'CODE', mfaToken } : { mfa: 'SETUP', mfaToken, ...(await this.beginMfa(u)) };
  }
  async beginMfa(u: any) {
    const secret = newSecret();
    await Users.updateOne({ _id: u._id }, { 'mfa.pendingSecret': encrypt(secret) });
    return { secret, uri: `otpauth://totp/${encodeURIComponent(`${config.product}:${u.email}`)}?secret=${secret}&issuer=${encodeURIComponent(config.product)}` };
  }
  /** Turns two-step login on, once the app shows the right code. Recovery codes are shown only here. */
  async confirmMfa(u: any, code: string): Promise<string[]> {
    if (!u.mfa?.pendingSecret) throw new BadRequestException('Start the setup again');
    const step = checkTotp(decrypt(u.mfa.pendingSecret), code);
    if (step === null) { await this.failed(u); throw new UnauthorizedException('Wrong code. Check the time on your phone'); }
    const recovery = Array.from({ length: 8 }, () => randomBytes(5).toString('hex'));
    await Users.updateOne({ _id: u._id }, { mfa: { secret: u.mfa.pendingSecret, enabledAt: new Date(), lastStep: step, recovery: recovery.map(sha256) }, failedLogins: 0 });
    return recovery;
  }
  async mfa(token: string, code: string, ip: string, device?: string) {
    const claims = await this.jwt.verifyAsync<{ sub: string; purpose?: string }>(token).catch(() => null);
    const u: any = claims?.purpose === 'mfa' && await Users.findOne({ _id: claims.sub, status: 'ACTIVE' }).lean();
    if (!u) throw new UnauthorizedException('Enter your password again');
    this.refuseLocked(u);
    if (!u.mfa?.enabledAt) { const recoveryCodes = await this.confirmMfa(u, code); return { ...(await this.open(u, ip, device)), recoveryCodes }; }
    const step = checkTotp(decrypt(u.mfa.secret), code, u.mfa.lastStep ?? 0);
    // Conditions in the update make each code work once, even if it is sent twice at the same moment.
    const used = step !== null ? await Users.updateOne({ _id: u._id, $or: [{ 'mfa.lastStep': { $lt: step } }, { 'mfa.lastStep': null }] }, { 'mfa.lastStep': step })
      : await Users.updateOne({ _id: u._id, 'mfa.recovery': sha256(code.trim().toLowerCase()) }, { $pull: { 'mfa.recovery': sha256(code.trim().toLowerCase()) } });
    if (!used.modifiedCount) { await this.failed(u); throw new UnauthorizedException('Wrong or used code'); }
    return this.open(u, ip, device);
  }

  async requestCode(mobile: string) {
    if ((await LoginCodes.countDocuments({ mobile, createdAt: { $gt: new Date(Date.now() - 600_000) } })) >= 3) throw new HttpException('Too many codes requested. Try again in 10 minutes', 429);
    const code = config.testCode || String(randomInt(1_000_000)).padStart(6, '0');
    await LoginCodes.create({ mobile, codeHash: sha256(mobile + code), expiresAt: new Date(Date.now() + 300_000) });
    await this.sms.code(mobile, code);
    return { sent: true, expiresInSeconds: 300 };
  }
  async patient(mobile: string, code: string, ip: string, device?: string) {
    const c: any = await LoginCodes.findOneAndUpdate({ mobile, usedAt: null, expiresAt: { $gt: new Date() }, attempts: { $lt: 5 } }, { $inc: { attempts: 1 } }, { sort: { createdAt: -1 } }).lean();
    if (!c || c.codeHash !== sha256(mobile + code) || !(await LoginCodes.updateOne({ _id: c._id, usedAt: null }, { usedAt: new Date() })).modifiedCount) throw new UnauthorizedException('Wrong or expired code');
    const u: any = await Users.findOneAndUpdate({ mobile, role: 'PATIENT' }, { $setOnInsert: { mobile, role: 'PATIENT', status: 'ACTIVE' } }, { upsert: true, returnDocument: 'after' }).lean();
    if (u.status !== 'ACTIVE') throw new UnauthorizedException('This login is blocked. Please call the hospital');
    return this.open(u, ip, device);
  }

  private async open(u: any, ip: string, device?: string) {
    const secret = randomBytes(32).toString('base64url');
    const life = u.role === 'PATIENT' ? config.patientDays * 86_400_000 : config.staffHours * 3_600_000;
    const s = await Sessions.create({ userId: u._id, refreshHash: sha256(secret), ip, device: device?.slice(0, 200), lastUsedAt: new Date(), expiresAt: new Date(Date.now() + life) });
    await Users.updateOne({ _id: u._id }, { failedLogins: 0 });
    await audit({ id: String(u._id), role: u.role, ip } as Caller, 'auth.login');
    return this.tokens(u, String(s._id), secret);
  }
  private async tokens(u: any, sid: string, secret: string) {
    return { accessToken: await this.jwt.signAsync({ sub: String(u._id), sid }, { expiresIn: config.accessMinutes * 60 }), refreshToken: `${sid}.${secret}`, expiresInSeconds: config.accessMinutes * 60, user: { id: String(u._id), role: u.role, name: u.name ?? null, email: u.email ?? null, mobile: u.mobile ?? null } };
  }
  /** A refresh token works until its successor is used, so a lost answer can be asked for again. Using an older one means it was copied: the login ends. */
  async refresh(token: string) {
    const [sid, secret] = token.split('.');
    if (!/^[0-9a-f]{24}$/.test(sid) || !secret) throw new UnauthorizedException('Log in again');
    const old = sha256(secret); const next = randomBytes(32).toString('base64url');
    const s: any = await Sessions.findOneAndUpdate({ _id: sid, $or: [{ refreshHash: old }, { previousHash: old }], revokedAt: null, expiresAt: { $gt: new Date() } }, { refreshHash: sha256(next), previousHash: old, lastUsedAt: new Date() }).lean();
    const u = s && await Users.findOne({ _id: s.userId, status: 'ACTIVE' }).lean();
    if (!u) { if ((await Sessions.updateOne({ _id: sid, revokedAt: null }, { revokedAt: new Date() })).modifiedCount) this.log.warn(`Login session ${sid} ended: an old refresh token was used, so it may have been copied`); throw new UnauthorizedException('Log in again'); }
    return this.tokens(u, sid, next);
  }
}
export const endLogins = (userId: string, except?: string) => Sessions.updateMany({ userId, revokedAt: null, ...(except ? { _id: { $ne: except } } : {}) }, { revokedAt: new Date() });

@ApiTags('Login') @Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}
  @Public() @Limit(20) @Post('staff/login') @HttpCode(200) @ApiOperation({ summary: 'Staff login. Answers with tokens, or with mfa CODE or SETUP and an mfaToken' })
  staff(@Body() b: StaffLogin, @Ip() ip: string, @Headers('user-agent') d?: string) { return this.auth.staff(b.email, b.password, ip, d); }
  @Public() @Limit(20) @Post('staff/mfa') @HttpCode(200) @ApiOperation({ summary: 'Second step. During SETUP it also turns two-step login on and returns recovery codes' })
  mfa(@Body() b: MfaCode, @Ip() ip: string, @Headers('user-agent') d?: string) { return this.auth.mfa(b.mfaToken, b.code, ip, d); }
  @Public() @Limit(60) @Post('patient/code') @HttpCode(200) @ApiOperation({ summary: 'Send a login code to a patient\'s mobile' }) code(@Body() b: CodeRequest) { return this.auth.requestCode(b.mobile); }
  @Public() @Limit(100) @Post('patient/login') @HttpCode(200) @ApiOperation({ summary: 'Patient login with the code' })
  patient(@Body() b: CodeCheck, @Ip() ip: string, @Headers('user-agent') d?: string) { return this.auth.patient(b.mobile, b.code, ip, d); }
  @Public() @Limit(1000) @Post('refresh') @HttpCode(200) @ApiOperation({ summary: 'New tokens for a refresh token' }) refresh(@Body() b: RefreshRequest) { return this.auth.refresh(b.refreshToken); }
  @ApiBearerAuth() @Post('logout') @HttpCode(204) @ApiOperation({ summary: 'End this login' }) async logout(@Me() me: Caller) { await Sessions.updateOne({ _id: me.sessionId }, { revokedAt: new Date() }); }
}

class PushToken { @Str({ min: 0, max: 400, pattern: /^[\w:.-]*$/, description: 'Empty: no more push messages' }) token: string; }
@ApiTags('My login') @ApiBearerAuth() @Controller('me')
export class MeController {
  constructor(private readonly auth: AuthService) {}
  @Get() @ApiOperation({ summary: 'Who I am and what I may do' })
  async me(@Me() me: Caller) { const u: any = await Users.findById(me.id).lean(); return { id: me.id, role: me.role, roleName: me.roleName, worksAs: me.worksAs, name: me.name, email: u.email ?? null, mobile: u.mobile ?? null, permissions: me.permissions, off: me.off, blocked: blocked(me.off), mfa: me.mfa, mfaRequired: me.needsMfa || config.mfaRoles.includes(me.role) }; }
  @Put('push') @HttpCode(204) @ApiOperation({ summary: 'The app on this phone gives its Firebase token, to receive push messages until the login ends' })
  async push(@Me() me: Caller, @Body() b: PushToken) { if (b.token) await Sessions.updateMany({ pushToken: b.token, _id: { $ne: me.sessionId } }, { $unset: { pushToken: 1 } }); await Sessions.updateOne({ _id: me.sessionId }, b.token ? { pushToken: b.token } : { $unset: { pushToken: 1 } }); }
  @Get('sessions') @ApiOperation({ summary: 'Where I am logged in' })
  async sessions(@Me() me: Caller) { return (await Sessions.find({ userId: me.id, revokedAt: null, expiresAt: { $gt: new Date() } }, 'device ip lastUsedAt createdAt').sort({ lastUsedAt: -1 }).lean()).map((s: any) => ({ ...out(s), current: String(s._id) === me.sessionId })); }
  @Delete('sessions/:id') @HttpCode(204) @ApiOperation({ summary: 'End one of my logins' })
  async end(@Me() me: Caller, @IdParam() id: string) { if (!(await Sessions.updateOne({ _id: id, userId: me.id, revokedAt: null }, { revokedAt: new Date() })).modifiedCount) throw new NotFoundException('Login not found'); }
  @Post('password') @HttpCode(204) @Limit(20) @ApiOperation({ summary: 'Change my password; my other logins end' })
  async password(@Me() me: Caller, @Body() b: PasswordChange) {
    const u: any = await Users.findById(me.id).lean();
    if (!(await passwordMatches(b.current, u.passwordHash))) throw new BadRequestException('The present password is wrong');
    await Users.updateOne({ _id: me.id }, { passwordHash: await hashPassword(b.next), passwordChangedAt: new Date() });
    await endLogins(me.id, me.sessionId); await audit(me, 'auth.password'); await notify('STAFF_SECURITY', [staffTarget(u)], { what: 'your password was changed' });
  }
  @Post('mfa/start') @HttpCode(200) @ApiOperation({ summary: 'Begin two-step login; works after mfa/confirm' })
  async start(@Me() me: Caller) { const u: any = await Users.findById(me.id).lean(); if (!u.email) throw new BadRequestException('Two-step login is for staff'); if (u.mfa?.enabledAt) throw new BadRequestException('Two-step login is on already'); return this.auth.beginMfa(u); }
  @Post('mfa/confirm') @HttpCode(200) @Limit(20) @ApiOperation({ summary: 'Turn two-step login on; returns recovery codes once' })
  async confirm(@Me() me: Caller, @Body() b: Code) { const u: any = await Users.findById(me.id).lean(); if (u.mfa?.enabledAt) throw new BadRequestException('Two-step login is on already'); const recoveryCodes = await this.auth.confirmMfa(u, b.code); await audit(me, 'auth.mfa_on'); await notify('STAFF_SECURITY', [staffTarget(u)], { what: 'two-step login was turned on' }); return { recoveryCodes }; }
}
