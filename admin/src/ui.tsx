import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Alert, App, Button, Form, Modal, QRCode, Space, Tag, Typography } from 'antd';
import { Columns, Grid, rows } from './grid';
import dayjs from 'dayjs';
import { ArrowLeft } from 'lucide-react';
import { createContext, isValidElement, ReactNode, useContext, useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from './api';
import { COMMON } from './text/common';
import { TEXT } from './text/ui';

export interface Me { id: string; role: string; roleName: string; worksAs: string; blocked: string[]; name: string; email: string; permissions: string[]; mfa: boolean; mfaRequired: boolean }
export const MeContext = createContext<Me>(null!);
export const useMe = () => useContext(MeContext);
export const useCan = () => { const me = useMe(); return (p: string) => me.permissions.includes(p); };
/** A right can be limited, for example to adding without deleting. The server says which requests that forbids; their buttons are left out. */
export function useAllowed() { const me = useMe(); return (method: string, path: string) => !me?.blocked?.some((b) => { const [m, pattern] = b.split(' '); const [x, y] = [pattern.split('/'), path.split('?')[0].split('/')]; return m === method && x.length === y.length && x.every((part, i) => part.startsWith(':') || part === y[i]); }); }
export const May = ({ send, to, children }: { send: string; to: string; children: ReactNode }) => (useAllowed()(send, to) ? children : null);
/** The staff roles with the names that the hospital gave them. */
export const useRoles = () => useQuery({ queryKey: ['role-names'], staleTime: 60_000, queryFn: () => api<{ id: string; name: string; worksAs: string }[]>('GET', '/me/roles') }).data ?? [];
export const useRoleName = () => { const l = useRoles(); return (code: string) => l.find((r) => r.id === code)?.name ?? words(code); };
export const when = (t?: string | null) => (t ? dayjs(t).format('D MMM YYYY, h:mm a') : '');
export const day = (t?: string | null) => (t ? dayjs(t.slice(0, 10)).format('D MMM YYYY') : '');
export const words = (code: string) => { const t = code.replace(/[_.]/g, ' ').toLowerCase(); return t === 'hr manager' ? TEXT.hrManager : t[0].toUpperCase() + t.slice(1); };
export const rupees = (paise?: number | null) => (paise == null ? '' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100));
export const mobile = (m?: string) => (m ? m.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2') : '');
export function age(dob: string) { const m = dayjs().diff(dayjs(dob.slice(0, 10)), 'month'); return m < 24 ? TEXT.months(m) : TEXT.years(Math.floor(m / 12)); }
export const need = (message: string) => [{ required: true, message }];
const COLORS: Record<string, string> = { ACTIVE: 'green', INACTIVE: 'default', DECEASED: 'default', SUSPENDED: 'red', EMERGENCY: 'red' };
export const Status = ({ value }: { value: string }) => <Tag color={COLORS[value] ?? 'blue'}>{words(value)}</Tag>;

/** A title that is a link leads back to the list; the page then has its own heading further down. */
export const Page = ({ title, actions, children }: { title: ReactNode; actions?: ReactNode; children: ReactNode }) => { const back = isValidElement(title) && title.type === Link; return <><header className={`page-head${back ? ' back' : ''}`}>{back ? <p><ArrowLeft size={18} aria-hidden />{title}</p> : <Typography.Title level={1}>{title}</Typography.Title>}<Space wrap>{actions}</Space></header>{children}</>; };
export const Problem = ({ error, retry }: { error: Error; retry: () => void }) => <Alert type="error" showIcon title={error.message} action={<Button size="small" onClick={retry}>{COMMON.tryAgain}</Button>} />;

/** A long list, page by page from the server, which also sorts it; loading, empty and error included. */
export function List({ path, params = '', columns, empty, onRow, page, setPage }: { path: string; params?: string; columns: Columns; empty: string; onRow?: (row: any) => void; page: number; setPage: (p: number) => void }) {
  const [chosen, choose] = useState<{ path: string; by?: string; order?: 'ascend' | 'descend' | null }>({ path }); const sort = chosen.path === path && chosen.order ? chosen : { path }; const [size, setSize] = useState(rows); const order = sort.by ? `&sort=${sort.order === 'descend' ? '-' : ''}${sort.by}` : '';
  const q = useQuery({ queryKey: [path, params, page, order, size], placeholderData: (old) => old, queryFn: () => api<{ items: any[]; total: number }>('GET', `${path}?limit=${size}&offset=${page * size}${params}${order}`) });
  const last = Math.max(0, Math.ceil((q.data?.total ?? 0) / size) - 1); useEffect(() => { if (q.isSuccess && !q.isPlaceholderData && page > last) setPage(last); }); // the last row of the last page is gone
  if (q.isError && !q.data) return <Problem error={q.error} retry={() => q.refetch()} />;
  return <Grid rowKey="id" columns={columns} dataSource={q.data?.items} loading={q.isPending || (q.isPlaceholderData && q.isFetching)} locale={{ emptyText: q.isPending ? ' ' : empty }} server={{ ...sort, usual: () => { choose({ path }); if (page) setPage(0); } }}
    onChange={(_, __, s, { action }) => { if (action !== 'sort' || Array.isArray(s)) return; choose({ path, by: s.columnKey as string, order: s.order }); if (page) setPage(0); }}
    pagination={{ current: page + 1, pageSize: size, total: q.data?.total ?? 0, onChange: (p, next) => { if (next !== size) { setSize(next); if (page) setPage(0); } else if (p !== page + 1) setPage(p - 1); } }}
    onRow={onRow && ((r) => ({ onClick: () => onRow(r), tabIndex: 0, className: 'clickable', onKeyDown: (e) => { if (e.target !== e.currentTarget) return; if (e.key === 'Enter') onRow(r); const to = e.key === 'ArrowDown' ? e.currentTarget.nextElementSibling : e.key === 'ArrowUp' ? e.currentTarget.previousElementSibling : null; if (to?.classList.contains('clickable')) { e.preventDefault(); (to as HTMLElement).focus(); } } }))} />;
}
export function useAction() {
  const { message } = App.useApp(); const client = useQueryClient();
  return useMutation({ mutationFn: (a: { method: string; path: string; body?: unknown; done?: string }) => api(a.method, a.path, a.body), onSuccess: (_, a) => { if (a.done) message.success(a.done); return client.invalidateQueries(); }, onError: (e: Error) => { message.error(e.message); } });
}
/** Long dialogs scroll inside, so that their buttons stay visible and never move while somebody clicks. */
export const FIXED = { style: { top: 32 }, styles: { body: { maxHeight: 'calc(100vh - 190px)', overflowY: 'auto', paddingInline: 4 } } } as const;
/** A button that opens a form and sends it. */
export function FormButton({ label, title, confirm = label, done, method = 'POST', path, initial, convert = (v) => v, primary, small, danger, after, children }: { after?: (result: any) => void; label: string; title: string; confirm?: string; done: string; method?: string; path: string; initial?: object; convert?: (v: any) => object; primary?: boolean; small?: boolean; danger?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false); const id = useId(); const action = useAction(); const allowed = useAllowed()(method, path); if (!allowed) return null; // the form exists only while the dialog is open: fresh values each time, and no hidden fields in long lists
  return <><Button type={primary ? 'primary' : 'default'} size={small ? 'small' : undefined} danger={danger} onClick={() => setOpen(true)}>{label}</Button>
    {open && <Modal title={title} open onCancel={() => setOpen(false)} okText={confirm} okButtonProps={{ danger, htmlType: 'submit', form: id }} confirmLoading={action.isPending} {...FIXED}>
      <Form id={id} layout="vertical" requiredMark="optional" initialValues={initial} scrollToFirstError={{ block: 'center' }} onFinish={(v) => action.mutateAsync({ method, path, body: convert(v), done }).then((r) => { setOpen(false); after?.(r); }, () => undefined)}>{children}</Form></Modal>}</>;
}

/** The patient's wristband: the same band heads the record here and in both apps. */
export function Wristband({ p, allergies }: { p: any; allergies?: { substance: string; severity: string }[] }) {
  const severe = allergies?.filter((a) => a.severity === 'SEVERE') ?? [];
  return <section className={`wristband${p.status !== 'ACTIVE' ? ' off' : ''}`} aria-label={TEXT.patient(p.name, p.uhid)}>
    <div className="clasp" aria-hidden><i /><i /><i /></div>
    <span className="qr"><QRCode value={p.uhid} size={84} bordered={false} errorLevel="M" color="#10181c" bgColor="#ffffff" /></span>
    <div className="who"><h2>{p.name}</h2><p>{words(p.gender)}, {age(p.dateOfBirth)}{p.dobEstimated && TEXT.ageEstimated}{p.status !== 'ACTIVE' && `, ${words(p.status).toLowerCase()}`}</p></div>
    <dl><dt>{COMMON.uhid}</dt><dd>{p.uhid}</dd>{p.mobile && <><dt>{COMMON.mobile}</dt><dd>{mobile(p.mobile)}</dd></>}</dl>
    {severe.length > 0 && <div className="allergy" role="alert"><b>{TEXT.severeAllergy}</b>{severe.map((a) => a.substance).join(', ')}</div>}
  </section>;
}
