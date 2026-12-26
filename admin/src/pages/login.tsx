import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Alert, Button, Form, Input, QRCode, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { RESTORED } from '../store';
import { api, keep } from '../api';
import { entered, useSend } from '../store';
import { Mark } from '../theme';
import { Wristband } from '../ui';

const SAMPLE = { name: 'Asha Rao', uhid: 'SDH26-000001', gender: 'FEMALE', dateOfBirth: '1988-04-12', mobile: '+919800010001', status: 'ACTIVE' };
export function Login() {
  const [restored] = useState(() => sessionStorage.getItem(RESTORED)); useEffect(() => sessionStorage.removeItem(RESTORED), []);
  const hospital = useQuery({ queryKey: ['hospital'], queryFn: () => api('GET', '/hospital') });
  const client = useQueryClient(); const send = useSend();
  const [step, setStep] = useState<any>(null); const [codes, setCodes] = useState<string[] | null>(null); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const go = async (path: string, body: object) => {
    setBusy(true); setError('');
    try {
      const r = await api('POST', path, body);
      if (r.mfa) { setStep(r); return; }
      client.clear(); keep(r); if (r.recoveryCodes) setCodes(r.recoveryCodes); else send(entered());
    } catch (e: any) { setError(e.message); if (e.message.includes('password again')) setStep(null); } finally { setBusy(false); }
  };
  return <main className="login"><div className="form"><div className="card"><Mark size={52} />
    <Typography.Title level={1}>{hospital.data?.name ?? 'Hospital'}</Typography.Title><p className="quiet">{step ? 'Second step' : codes ? 'Almost done' : 'Log in to the administration'}</p>
    {restored && !error && <Alert type="success" showIcon title={`The data of ${restored} is restored. Please log in again.`} style={{ marginBottom: 16 }} />}{error && <Alert type="error" showIcon title={error} style={{ marginBottom: 16 }} />}
    {codes ? <><p>Two-step login is on. Keep these recovery codes in a safe place. Each works once if you lose your phone. They are not shown again.</p><div className="codes">{codes.map((c) => <div key={c}>{c}</div>)}</div><Button type="primary" size="large" style={{ marginTop: 20 }} onClick={() => send(entered())}>I have saved the codes</Button></>
      : step ? <Form key="step" layout="vertical" size="large" requiredMark={false} onFinish={(v) => go('/auth/staff/mfa', { mfaToken: step.mfaToken, code: v.code.trim() })}>
        {step.mfa === 'SETUP' && <><p>Your role needs two-step login. Scan this code with an authenticator app on your phone, then enter the 6 digits it shows.</p><QRCode value={step.uri} size={180} /><p style={{ overflowWrap: 'anywhere' }}>Or type this key: <b>{step.secret}</b></p></>}
        <Form.Item name="code" label={step.mfa === 'SETUP' ? 'Code from the app' : 'Code from your authenticator app, or a recovery code'} rules={[{ required: true, message: 'Enter the code' }]}><Input autoFocus autoComplete="one-time-code" maxLength={20} /></Form.Item>
        <Button type="primary" htmlType="submit" block loading={busy}>Continue</Button><Button type="link" block onClick={() => { setStep(null); setError(''); }}>Back</Button></Form>
        : <Form key="login" layout="vertical" size="large" requiredMark={false} onFinish={(v) => go('/auth/staff/login', v)}>
          <Form.Item name="email" label="Email" rules={[{ required: true, message: 'Enter your email' }]}><Input autoFocus autoComplete="username" /></Form.Item>
          <Form.Item name="password" label="Password" rules={[{ required: true, message: 'Enter your password' }]}><Input.Password autoComplete="current-password" /></Form.Item>
          <Button type="primary" htmlType="submit" block loading={busy}>Log in</Button></Form>}
  </div></div><div className="art" aria-hidden><svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice"><path className="r1" d="M-60 640C160 420 300 820 520 590S760 210 900 300" /><path className="r2" d="M-60 250C140 90 330 420 520 250S720 20 900 90" /></svg><Wristband p={SAMPLE} /></div></main>;
}
export function Security({ mfa }: { mfa: boolean }) {
  const client = useQueryClient(); const [setup, setSetup] = useState<any>(null); const [codes, setCodes] = useState<string[] | null>(null); const [error, setError] = useState('');
  const run = async (f: () => Promise<void>) => { setError(''); try { await f(); } catch (e: any) { setError(e.message); } };
  return <section className="block"><h3>Two-step login</h3>{error && <Alert type="error" title={error} style={{ marginBottom: 12 }} />}
    {codes ? <><p>It is on. Save these recovery codes; they are not shown again.</p><div className="codes" style={{ maxWidth: 420 }}>{codes.map((c) => <div key={c}>{c}</div>)}</div><Button style={{ marginTop: 12 }} type="primary" onClick={() => { setCodes(null); setSetup(null); void client.invalidateQueries({ queryKey: ['me'] }); }}>I have saved the codes</Button></>
      : mfa ? <p>On. After a lost phone, use a recovery code or ask an administrator to reset it.</p>
        : setup ? <Form layout="vertical" style={{ maxWidth: 420 }} onFinish={(v) => run(async () => setCodes((await api('POST', '/me/mfa/confirm', { code: v.code })).recoveryCodes))}><QRCode value={setup.uri} size={180} /><p style={{ overflowWrap: 'anywhere' }}>Or type this key: <b>{setup.secret}</b></p><Form.Item name="code" label="Code from the app" rules={[{ required: true, pattern: /^\d{6}$/, message: '6 digits' }]}><Input maxLength={6} autoComplete="one-time-code" /></Form.Item><Button type="primary" htmlType="submit">Turn on</Button></Form>
          : <><p>Off. With it, a stolen password alone is not enough to get in.</p><Button type="primary" onClick={() => run(async () => setSetup(await api('POST', '/me/mfa/start', {})))}>Set up two-step login</Button></>}</section>;
}
