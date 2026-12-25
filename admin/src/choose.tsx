/** Finding a patient, a doctor, a free time or a free bed: the same everywhere. */
import { useQuery } from '@tanstack/react-query';
import { DatePicker, Form, Select, Skeleton } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import { useEffect, useState } from 'react';
import { api } from './api';
import { age, mobile, need } from './ui';
export function PatientPick({ id, value, onChange, first }: { id?: string; value?: string; onChange?: (id?: string) => void; first?: any }) {
  const [text, setText] = useState(''); const [q, setQ] = useState(''); useEffect(() => { const t = setTimeout(() => setQ(text.trim()), 300); return () => clearTimeout(t); }, [text]);
  const r = useQuery({ queryKey: ['patient-pick', q], enabled: q.length > 1, queryFn: () => api<{ items: any[] }>('GET', `/patients?status=ACTIVE&limit=15&q=${encodeURIComponent(q)}`) });
  return <Select id={id} showSearch={{ onSearch: setText, filterOption: false }} allowClear value={value} onChange={onChange} placeholder="Name, UHID or mobile number" loading={r.isFetching} notFoundContent={q.length > 1 && !r.isFetching ? 'Nobody found. Register the patient first.' : null}
    options={(r.data?.items ?? (first ? [first] : [])).map((p) => ({ value: p.id, label: `${p.name}, ${age(p.dateOfBirth)}, ${p.uhid}${p.mobile ? `, ${mobile(p.mobile)}` : ''}` }))} />;
}
export const PatientField = ({ first }: { first?: any }) => <Form.Item name="patientId" label="Patient" rules={need('Choose the patient')}><PatientPick first={first} /></Form.Item>;
export const useDoctors = () => useQuery({ queryKey: ['doctors'], queryFn: () => api<any[]>('GET', '/doctors') }).data ?? [];
export const DoctorField = ({ label = 'Doctor' }) => { const d = useDoctors(); return <Form.Item name="doctorId" label={label} rules={need('Choose the doctor')}><Select showSearch={{ optionFilterProp: 'label' }} options={d.map((x) => ({ value: x.id, label: `${x.name}, ${x.department}` }))} /></Form.Item>; };
/** Day and time; taken times stay visible. */
export function SlotPick({ id, doctorId, value, onChange }: { id?: string; doctorId?: string; value?: string; onChange?: (v?: string) => void }) {
  const [day, setDay] = useState<Dayjs>(dayjs()); const q = useQuery({ queryKey: ['slots', doctorId, day.format('YYYY-MM-DD')], enabled: !!doctorId, queryFn: () => api<any[]>('GET', `/doctors/${doctorId}/slots?day=${day.format('YYYY-MM-DD')}`) });
  if (!doctorId) return <span>Choose the doctor first</span>;
  return <><DatePicker id={id} aria-label="Day" value={day} format="ddd, D MMM YYYY" allowClear={false} minDate={dayjs()} maxDate={dayjs().add(90, 'day')} onChange={(d) => { setDay(d!); onChange?.(undefined); }} style={{ width: '100%', marginBottom: 10 }} />
    {q.isPending ? <Skeleton active paragraph={{ rows: 1 }} /> : q.data?.length ? <div className="slots" role="radiogroup" aria-label="Time">{q.data.map((s) => <button key={s.startsAt} type="button" role="radio" aria-checked={value === s.startsAt} disabled={!s.free} onClick={() => onChange?.(s.startsAt)}>{dayjs(s.startsAt).format('h:mm a')}</button>)}</div> : <p>No consulting hours on this day</p>}</>;
}
export function BedField() {
  const q = useQuery({ queryKey: ['wards'], queryFn: () => api<any[]>('GET', '/wards') }); return <Form.Item name="bedId" label="Bed" rules={need('Choose a free bed')}><Select showSearch={{ optionFilterProp: 'label' }} placeholder="Free beds" notFoundContent="No bed is free" options={(q.data ?? []).filter((w) => w.active).map((w) => ({ label: w.name, title: w.name, options: w.beds.filter((b: any) => b.status === 'AVAILABLE').map((b: any) => ({ value: b.id, label: `${w.name}, bed ${b.number}` })) })).filter((g) => g.options.length)} /></Form.Item>;
}
