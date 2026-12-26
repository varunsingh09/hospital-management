import { ArgumentsHost, CanActivate, Catch, createParamDecorator, ExceptionFilter, ExecutionContext, ForbiddenException, HttpException, Injectable, Logger, SetMetadata, UnauthorizedException, applyDecorators, Param } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { ApiExtension } from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { Redis } from 'ioredis';
import mongoose, { ClientSession } from 'mongoose';
import { config } from '../config.js';
import { requestId, setUser } from './log.js';
import { routeOf } from './operations.js';
import { AuditLogs, Roles, Sessions, Users } from '../models/index.js';

/** Every error leaves as {statusCode, message, ...}. Database details never do. */
@Catch()
export class ErrorFilter implements ExceptionFilter {
  private readonly log = new Logger('Error');
  catch(e: any, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();
    let status = 500; let body: object = { message: 'Something went wrong on our side' };
    if (e instanceof HttpException) { status = e.getStatus(); const r = e.getResponse() as any; const { error, statusCode, ...rest } = typeof r === 'string' ? { message: r } as any : r; body = rest; }
    else if (e?.type === 'entity.parse.failed') { status = 400; body = { message: 'Invalid JSON' }; }
    else if (e?.type === 'entity.too.large') { status = 413; body = { message: 'Too much data' }; }
    else if (e?.code === 11000) { status = 409; body = { message: `Already exists: ${Object.keys(e.keyPattern ?? {}).join(', ')}` }; }
    else if (e instanceof mongoose.Error.ValidationError) { status = 400; body = { message: Object.values(e.errors).map((x) => x.message) }; }
    else if (e instanceof mongoose.Error.VersionError) { status = 409; body = { message: 'Somebody else changed this in the meantime. Reload and try again' }; }
    if (status === 500) { this.log.error(e?.message ?? String(e), e?.stack ?? ''); body = { ...body, requestId: requestId() }; } // with this number the line is found in the log
    if (!res.headersSent) res.status(status).json({ statusCode: status, ...body });
  }
}

export interface Caller { id: string; role: string; roleName: string; worksAs: string; off: string[]; needsMfa: boolean; name: string; sessionId: string; permissions: string[]; ip: string; mfa: boolean }
export const Me = createParamDecorator((_: unknown, ctx: ExecutionContext): Caller => ctx.switchToHttp().getRequest().caller);
/** An id in the address; anything else is refused before it reaches the database. */
export const IdParam = (name = 'id', pattern = /^[0-9a-f]{24}$/) => Param(name, { transform: (v: string) => { if (!pattern.test(v)) throw new HttpException('Not a valid id', 400); return v; } });
export const Public = () => SetMetadata('public', true);
/** A staff permission. Without @Public, @Can or @Patient a route is open to any login. The documentation carries it, and a test tries every role on it. */
export const Can = (permission: string) => applyDecorators(SetMetadata('permission', permission), ApiExtension('x-permission', permission));
export const PatientOnly = () => applyDecorators(SetMetadata('patient', true), ApiExtension('x-permission', 'PATIENT'));
/** At most `max` calls a minute per address, for logins. */
export const Limit = (max: number) => SetMetadata('limit', max);

@Injectable()
export class RateGuard implements CanActivate {
  private readonly redis = config.redisUrl ? new Redis(config.redisUrl, { maxRetriesPerRequest: 1 }) : null;
  private minute = 0; private counts = new Map<string, number>();
  constructor(private readonly reflector: Reflector, private readonly jwt: JwtService) { this.redis?.on('error', (e) => new Logger('Redis').error(e.message)); }
  onModuleDestroy() { this.redis?.disconnect(); }
  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest<Request>();
    const own = this.reflector.get<number>('limit', ctx.getHandler());
    const login = own ? null : await this.jwt.verifyAsync<{ sid?: string }>(req.headers.authorization?.slice(7) ?? '').catch(() => null);
    const max = own ?? (login?.sid ? config.perLogin : config.perAddress);
    if ((await this.count(`${own ? ctx.getHandler().name : 'all'}:${login?.sid ?? req.ip}`)) > max) throw new HttpException('Too many requests, try again shortly', 429);
    return true;
  }
  private async count(key: string): Promise<number> {
    const minute = Math.floor(Date.now() / 60_000);
    if (this.redis) { const [[, n]] = (await this.redis.multi().incr(`rate:${key}:${minute}`).expire(`rate:${key}:${minute}`, 60).exec()) as [[null, number]]; return n; }
    if (minute !== this.minute) { this.minute = minute; this.counts.clear(); }
    this.counts.set(key, (this.counts.get(key) ?? 0) + 1);
    return this.counts.get(key)!;
  }
}

/** Reads user, role and session on every call, so suspending, logging out and changing a role work at once. */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly jwt: JwtService) {}
  async canActivate(ctx: ExecutionContext) {
    const get = <T>(key: string) => this.reflector.getAllAndOverride<T>(key, [ctx.getHandler(), ctx.getClass()]);
    if (get('public')) return true;
    const req = ctx.switchToHttp().getRequest<Request & { caller: Caller }>();
    const [scheme, token] = (req.headers.authorization ?? '').split(' ');
    const claims = scheme === 'Bearer' && token ? await this.jwt.verifyAsync<{ sub: string; sid?: string }>(token).catch(() => null) : null;
    if (!claims?.sid) throw new UnauthorizedException('Log in first');
    const session: any = await Sessions.findOne({ _id: claims.sid, userId: claims.sub, revokedAt: null, expiresAt: { $gt: new Date() } }).lean();
    const user: any = session && await Users.findOne({ _id: claims.sub, status: 'ACTIVE' }).lean();
    if (!user) throw new UnauthorizedException('This login has ended');
    const role: any = await Roles.findById(user.role).lean();
    req.caller = { id: String(user._id), role: user.role, roleName: role?.name ?? '', worksAs: role?.worksAs ?? 'OTHER', off: user.role === 'SUPER_ADMIN' ? [] : role?.off ?? [], needsMfa: !!role?.needsMfa, name: user.name ?? '', sessionId: claims.sid, permissions: role?.permissions ?? [], ip: req.ip ?? '', mfa: !!user.mfa?.enabledAt };
    setUser(req.caller.id, user.role);
    const permission = get<string>('permission');
    if (permission && !req.caller.permissions.includes(permission)) throw new ForbiddenException('Your role does not allow this');
    if (permission && req.caller.off.length) { const { operation } = routeOf(ctx.getClass(), ctx.getHandler()); if (req.caller.off.includes(`${permission}:${operation}`)) throw new ForbiddenException(`Your role may not ${{ view: 'view', create: 'add', update: 'change', delete: 'delete or cancel' }[operation]} this`); }
    if (get('patient') && user.role !== 'PATIENT') throw new ForbiddenException('Only for patients');
    return true;
  }
}

export const audit = (me: Caller | null, action: string, x: { patientId?: unknown; targetId?: unknown; data?: object } = {}, session?: ClientSession) =>
  AuditLogs.create([{ actorId: me?.id, actorRole: me?.role, action, patientId: x.patientId, targetId: x.targetId && String(x.targetId), data: x.data, ip: me?.ip }], { session });
/** For search: what people type must be text, not a pattern. */
export const startsWith = (v: string) => new RegExp(`^${v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
