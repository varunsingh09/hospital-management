/** Tells open panels and apps that something changed, never what: each of them then asks the API again, with its own rights. */
import type { Server as HttpServer } from 'node:http';
import type { JwtService } from '@nestjs/jwt';
import { Server } from 'socket.io';
import { config } from '../config.js';
import { Sessions, Users } from '../models/index.js';
let io: Server | null = null;
export function startLive(http: HttpServer, jwt: JwtService) {
  io = new Server(http, { cors: { origin: config.corsOrigins }, serveClient: false, transports: ['websocket'], maxHttpBufferSize: 10_000 });
  io.use(async (s, next) => {
    try {
      const c = await jwt.verifyAsync<{ sub: string; sid?: string }>(String(s.handshake.auth?.token ?? ''));
      if (!c.sid || !(await Sessions.exists({ _id: c.sid, userId: c.sub, revokedAt: null, expiresAt: { $gt: new Date() } }))) throw new Error();
      const u: any = await Users.findOne({ _id: c.sub, status: 'ACTIVE' }, 'role').lean(); if (!u) throw new Error();
      await s.join(u.role === 'PATIENT' ? `user:${c.sub}` : 'staff'); next();
    } catch { next(new Error('Log in first')); }
  });
}
export const stopLive = async () => { const s = io; io = null; s?.disconnectSockets(true); };
/** topic: what kind of list is out of date, such as "appointments". */
export function changed(topic: string, userId?: unknown) { io?.to('staff').emit('changed', topic); if (userId) io?.to(`user:${userId}`).emit('changed', topic); }
