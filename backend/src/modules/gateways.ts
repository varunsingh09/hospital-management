/** Online payments: which gateways patients can use, and their keys. Whoever changes the keys decides where the money goes, so only the super admin can. */
import { BadRequestException, Body, Controller, Get, HttpCode, HttpException, Post, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { encrypt, passwordMatches } from '../common/crypto.js';
import { Bool, Int, Str } from '../common/fields.js';
import { Gateway, GatewayAccount, GatewayError, GatewayState, state, tryAccount } from '../common/gateways.js';
import { audit, Caller, Can, IdParam, Limit, Me } from '../common/http.js';
import { changed } from '../common/live.js';
import { config } from '../config.js';
import { nextNumber, PaymentGateways, Payments, tx, Users } from '../models/index.js';
const CODE = /^(RAZORPAY|CASHFREE|MOCK)$/;
class GatewayChange {
  @Bool({ description: 'Offered to patients. The keys are tried first' }) enabled: boolean; @Str({ optional: true, max: 60, example: 'UPI, card or net banking', description: 'What patients read on the button' }) name?: string; @Int({ optional: true, max: 99, description: 'The lowest comes first' }) order?: number;
  @Str({ optional: true, pattern: /^[\w-]{5,100}$/, description: 'New keys: key id of Razorpay or app id of Cashfree. They need `keySecret` and `password`' }) keyId?: string; @Str({ optional: true, min: 8, max: 200, pattern: /^\S+$/ }) keySecret?: string; @Str({ optional: true, min: 8, max: 200, pattern: /^\S+$/, description: 'Razorpay only: the secret of the webhook' }) webhookSecret?: string; @Bool({ optional: true, description: 'Cashfree only: real payments. Empty: found out by trying. With Razorpay the key id says it' }) live?: boolean;
  @Str({ optional: true, max: 200, description: 'Your own password; needed to change keys' }) password?: string;
}
@ApiTags('Online payments') @ApiBearerAuth() @Controller('payment-gateways')
export class GatewaysController {
  @Can('gateways.manage') @Get() @ApiOperation({ summary: 'Gateways, whether they are on, and what came in during the last 30 days. Secrets are never shown' })
  async list() {
    const [l, sums]: [GatewayState[], any[]] = await Promise.all([state(), Payments.aggregate([{ $match: { gateway: { $exists: true }, createdAt: { $gt: new Date(Date.now() - 30 * 86_400_000) } } }, { $group: { _id: '$gateway', paid: { $sum: { $cond: [{ $eq: ['$status', 'PAID'] }, 1, 0] } }, paidPaise: { $sum: { $cond: [{ $eq: ['$status', 'PAID'] }, '$amountPaise', 0] } }, started: { $sum: 1 } } }])]);
    return l.filter((g) => g.code !== 'MOCK' || !config.production).map((g) => { const s = sums.find((x) => x._id === g.code); return { code: g.code, enabled: g.enabled, name: g.name, order: g.order, source: g.source, keyId: g.account?.keyId ?? null, live: g.account?.live ?? false, hasWebhookSecret: !!g.account?.webhookSecret, webhook: g.code === 'MOCK' ? null : `${config.publicUrl}/api/v1/webhooks/${g.code.toLowerCase()}`, checkedAt: g.checkedAt ?? null, checkError: g.checkError ?? null, last30Days: { paid: s?.paid ?? 0, paidPaise: s?.paidPaise ?? 0, started: s?.started ?? 0 } }; });
  }
  @Can('gateways.manage') @Limit(20) @Put(':code') @HttpCode(204) @ApiOperation({ summary: 'Switch a gateway on or off, name it, or enter new keys. Works at once' })
  async change(@Me() me: Caller, @IdParam('code', CODE) code: Gateway, @Body() b: GatewayChange) {
    const now = (await state()).find((g) => g.code === code)!; const keys = b.keyId !== undefined || b.keySecret !== undefined || b.webhookSecret !== undefined || (b.live !== undefined && b.live !== !!now.account?.live); let account = now.account;
    if (code === 'MOCK' && (keys || config.production)) throw new BadRequestException(config.production ? 'There are no test payments in production' : 'The test payment has no keys');
    if (keys) {
      const u: any = await Users.findById(me.id, 'passwordHash').lean(); if (!b.password || !(await passwordMatches(b.password, u?.passwordHash))) throw new BadRequestException('Enter your own password to change the keys');
      const keyId = b.keyId ?? now.account?.keyId; const other = keyId !== now.account?.keyId; const secret = b.keySecret ?? (other ? undefined : now.account?.secret); if (!keyId || !secret) throw new BadRequestException('A new key id needs its secret');
      if (code === 'RAZORPAY' && !/^rzp_(test|live)_\w+$/.test(keyId)) throw new BadRequestException('The key id of Razorpay begins with rzp_test_ or rzp_live_'); const live = code === 'RAZORPAY' ? keyId.startsWith('rzp_live_') : b.live ?? (other || b.keySecret ? !/^TEST/i.test(keyId) && !/test/i.test(secret) : !!now.account!.live); if (code === 'CASHFREE' && live && /^TEST/i.test(keyId)) throw new BadRequestException('This app id of Cashfree is for test payments');
      account = { keyId, secret, live, webhookSecret: code === 'CASHFREE' ? '' : b.webhookSecret ?? (other ? '' : now.account?.webhookSecret ?? '') };
    }
    if (b.enabled && code !== 'MOCK') { if (!account) throw new BadRequestException('Enter the keys first'); if (config.production && !account.live) throw new BadRequestException('These keys are for test payments. Production takes only real ones'); if (keys || !now.enabled) try { await this.attempt(code, account); } catch (e) { // Cashfree keys do not always say what they are for: try the other system too
      const turned = { ...account, live: !account.live }; if (code !== 'CASHFREE' || !keys || b.live !== undefined || (config.production && !turned.live) || !(await this.attempt(code, turned).then(() => true, () => false))) throw e; account = turned;
    } }
    const seal = (a: GatewayAccount) => ({ keyId: a.keyId, secret: encrypt(a.secret), ...(a.webhookSecret ? { webhookSecret: encrypt(a.webhookSecret) } : {}), live: a.live });
    await tx(async (s) => {
      await nextNumber('payment-gateway', s); const d: any = await PaymentGateways.findById(code).session(s).lean(); if (keys && (d?.account?.keyId ?? null) !== (now.source === 'PANEL' ? now.account!.keyId : null)) throw new BadRequestException('Somebody else changed the keys in the meantime. Please look again');
      const old = d?.account && account && d.account.keyId !== account.keyId ? [d.account, ...(d.former ?? []).filter((f: any) => f.keyId !== d.account.keyId && f.keyId !== account!.keyId)].slice(0, 20) : null;
      await PaymentGateways.findByIdAndUpdate(code, { enabled: b.enabled, ...(b.name ? { name: b.name } : {}), ...(b.order !== undefined ? { order: b.order } : {}), ...(keys ? { account: seal(account!), ...(old ? { former: old } : {}), ...(b.enabled ? {} : { checkedAt: null }), checkError: null } : {}), ...(b.enabled && code !== 'MOCK' && (keys || !now.enabled) ? { checkedAt: new Date(), checkError: null } : {}) }, { upsert: true, session: s });
      await audit(me, 'gateway.change', { data: { code, enabled: b.enabled, name: b.name, order: b.order, ...(keys ? { keyId: account!.keyId, live: account!.live, keysChanged: true } : {}) } }, s);
    }); changed('billing');
  }
  @Can('gateways.manage') @Limit(20) @Post(':code/check') @HttpCode(200) @ApiOperation({ summary: 'Try the saved keys now. Moves no money' })
  async check(@IdParam('code', CODE) code: Gateway) {
    const g = (await state()).find((x) => x.code === code)!; if (!g.account) return { ok: false, error: 'No keys are entered yet' }; let error: string | null = null; try { await this.attempt(code, g.account); } catch (e: any) { error = String(e.message).slice(0, 300); }
    await PaymentGateways.findByIdAndUpdate(code, { $set: { checkedAt: new Date(), checkError: error }, $setOnInsert: { enabled: g.enabled } }, { upsert: true }); return { ok: !error, error };
  }
  private async attempt(code: Gateway, a: GatewayAccount) { try { await tryAccount(code, a); } catch (e: any) { throw e instanceof GatewayError ? new HttpException(e.message, [400, 401, 403].includes(e.status) ? 400 : 502) : e; } }
}
