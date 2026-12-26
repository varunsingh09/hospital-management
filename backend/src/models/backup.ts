import { collection, oneOf, ref } from './base.js';
/** Backups and restores that ran. This and the settings below are never part of a backup, so that a restore does not change them. `busy` is unique: one at a time. */
export const BackupRuns = collection('backup_runs', {
  kind: oneOf(['AUTO', 'MANUAL', 'BEFORE_RESTORE', 'RESTORE']), state: oneOf(['RUNNING', 'DONE', 'FAILED'], 'RUNNING'), phase: { type: String, enum: ['LOADING', 'SWAPPING'] }, busy: Boolean, night: { type: String, match: /^\d{4}-\d\d-\d\d$/ }, name: String, by: ref('users', false), byName: String,
  bytes: Number, records: Number, finishedAt: Date, error: { type: String, maxlength: 500 }, warning: { type: String, maxlength: 500 },
}, [[{ busy: 1 }, { unique: true, partialFilterExpression: { busy: true } }], [{ createdAt: -1 }], [{ night: 1, kind: 1 }]]);
export const BackupSettings = collection('backup_settings', { _id: String, enabled: { type: Boolean, default: true }, fromHour: { type: Number, default: 2, min: 0, max: 23 }, toHour: { type: Number, default: 4, min: 0, max: 23 }, keepDays: { type: Number, default: 14, min: 1, max: 3650 }, catchUp: { type: Boolean, default: false } });
