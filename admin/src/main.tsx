import '@fontsource/atkinson-hyperlegible-next/400.css';
import '@fontsource/atkinson-hyperlegible-next/700.css';
import '@fontsource-variable/bricolage-grotesque';
import './styles.css';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Button, Result, Spin } from 'antd';
import { Ambulance as AmbulanceIcon, CalendarCheck, DatabaseBackup, WalletCards, BarChart3, BedDouble, BriefcaseMedical, Building2, CalendarDays, ClipboardList, CreditCard, FileClock, FlaskConical, Globe, HeartPulse, House, IdCard, KeyRound, Landmark, LayoutGrid, MessageSquareText, MonitorCog, Pill, Scissors, Send, Settings, ShieldCheck, Siren, Stethoscope, Tag, UserRound, Users } from 'lucide-react';
import { ReactNode, StrictMode, useEffect, useMemo, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { api, ApiError } from './api';
import { useLive } from './live';
import { Ambulance } from './pages/ambulance';
import { AttendancePage } from './pages/attendance';
import { Gateways } from './pages/gateways';
import { Backups } from './pages/backup';
import { Appointments, Doctors, WaitingRoom } from './pages/clinic';
import { Department, Departments, Services, SettingsPage, Wards } from './pages/facility';
import { Home } from './pages/home';
import { AuditPage, MyLogin, RolesPage, ServerLogPage, Staff } from './pages/hospital';
import { Laboratory, LabOrder } from './pages/lab';
import { Login } from './pages/login';
import { Messages, MyNotifications } from './pages/messages';
import { Account, Billing, Insurance } from './pages/money';
import { Accounts, FeedbackPage, Hr, Operations } from './pages/office';
import { Patient, Patients } from './pages/patients';
import { Pharmacy } from './pages/pharmacy';
import { Admissions, Emergency, Visit } from './pages/visits';
import { Website } from './pages/website';
import { PageDef, Shell } from './shell';
import { store, useStore } from './store';
import { Theme, useHospital } from './theme';
import { Me, MeContext } from './ui';

const I = { size: 18, strokeWidth: 1.9 };
const PAGES: PageDef[] = [
  { path: '/', label: 'Start', icon: <House {...I} />, page: Home, words: 'dashboard home' },
  { path: '/patients', label: 'Patients', can: 'patients.read', icon: <UserRound {...I} />, page: Patients, words: 'register uhid' }, { path: '/appointments', label: 'Appointments', can: 'appointments.read', icon: <CalendarDays {...I} />, page: Appointments, words: 'queue opd token walk-in booking' }, { path: '/emergency', label: 'Emergency', can: 'emergency.manage', icon: <Siren {...I} />, page: Emergency, words: 'triage' }, { path: '/ambulance', label: 'Ambulance', can: 'ambulance.read', icon: <AmbulanceIcon {...I} />, page: Ambulance, words: 'trip vehicle driver call pick up transfer' }, { path: '/admissions', label: 'Inpatients', can: 'admissions.read', icon: <BedDouble {...I} />, page: Admissions, words: 'ipd admission discharge' }, { path: '/operations', label: 'Operations', can: 'admissions.read', icon: <Scissors {...I} />, page: Operations, words: 'theatre surgery ot' },
  { path: '/lab', label: 'Laboratory', can: 'lab.read', icon: <FlaskConical {...I} />, page: Laboratory, words: 'tests radiology results x-ray' }, { path: '/pharmacy', label: 'Pharmacy', can: 'pharmacy.read', icon: <Pill {...I} />, page: Pharmacy, words: 'medicines stock purchase vendors' },
  { path: '/billing', label: 'Bills and payments', can: 'billing.read', icon: <CreditCard {...I} />, page: Billing, words: 'invoice refund advance receipt' }, { path: '/payment-gateways', label: 'Online payments', can: 'gateways.manage', icon: <WalletCards {...I} />, page: Gateways, words: 'gateway razorpay cashfree upi keys' }, { path: '/insurance', label: 'Insurance', can: 'insurance.manage', icon: <ShieldCheck {...I} />, page: Insurance, words: 'tpa claim' }, { path: '/accounts', label: 'Accounts and reports', can: 'accounts.read', icon: <BarChart3 {...I} />, page: Accounts, words: 'expenses income revenue csv excel' },
  { path: '/departments', label: 'Departments', can: 'departments.manage', icon: <Building2 {...I} />, page: Departments }, { path: '/doctors', label: 'Doctors', can: 'doctors.manage', icon: <Stethoscope {...I} />, page: Doctors, words: 'hours leave schedule' }, { path: '/wards', label: 'Wards and beds', can: 'admissions.read', icon: <LayoutGrid {...I} />, page: Wards }, { path: '/services', label: 'Services and prices', can: 'services.manage', icon: <Tag {...I} />, page: Services }, { path: '/website', label: 'Website', can: 'website.manage', icon: <Globe {...I} />, page: Website, words: 'pages faq packages careers' },
  { path: '/staff', label: 'Staff logins', can: 'staff.read', icon: <Users {...I} />, page: Staff, words: 'password role users' }, { path: '/attendance', label: 'Attendance', can: 'attendance.manage', icon: <CalendarCheck {...I} />, page: AttendancePage, words: 'check in out late register shift present absent' }, { path: '/employees', label: 'Employees', can: 'hr.manage', icon: <IdCard {...I} />, page: Hr, words: 'attendance leave duty plan hr' }, { path: '/messages', label: 'Messages', can: 'notifications.send', icon: <Send {...I} />, page: Messages, words: 'announcement sms email whatsapp push' }, { path: '/feedback', label: 'Feedback', can: 'feedback.read', icon: <MessageSquareText {...I} />, page: FeedbackPage },
  { path: '/settings', label: 'Hospital settings', can: 'settings.manage', icon: <Settings {...I} />, page: SettingsPage, words: 'colour logo holidays opening hours' }, { path: '/backups', label: 'Backup and restore', can: 'backups.manage', icon: <DatabaseBackup {...I} />, page: Backups, words: 'save data copy database' }, { path: '/roles', label: 'Roles and permissions', can: 'roles.manage', icon: <KeyRound {...I} />, page: RolesPage }, { path: '/audit', label: 'Audit log', can: 'audit.read', icon: <FileClock {...I} />, page: AuditPage }, { path: '/server-log', label: 'Server log', can: 'logs.read', icon: <MonitorCog {...I} />, page: ServerLogPage },
];
const GROUPS: [string, ReactNode, string[]][] = [['Care', <HeartPulse {...I} key="1" />, ['/patients', '/appointments', '/emergency', '/ambulance', '/admissions', '/operations']], ['Lab and pharmacy', <BriefcaseMedical {...I} key="2" />, ['/lab', '/pharmacy']], ['Money', <Landmark {...I} key="3" />, ['/billing', '/payment-gateways', '/insurance', '/accounts']], ['Hospital', <Building2 {...I} key="4" />, ['/departments', '/doctors', '/wards', '/services', '/website']], ['People', <Users {...I} key="5" />, ['/staff', '/attendance', '/employees', '/messages', '/feedback']], ['System', <ClipboardList {...I} key="6" />, ['/settings', '/backups', '/roles', '/audit', '/server-log']]];
function Panel() {
  const me = useQuery({ queryKey: ['me'], queryFn: () => api<Me>('GET', '/me'), staleTime: 60_000 }); const hospital = useHospital(); useLive(); const rights = me.data?.permissions; const pages = useMemo(() => PAGES.filter((p) => !p.can || rights?.includes(p.can)), [rights]); useEffect(() => { if (hospital.data) document.title = `${hospital.data.name} administration`; }, [hospital.data]);
  if (me.isError) return <Result status="warning" title={me.error.message} extra={<Button type="primary" onClick={() => me.refetch()}>Try again</Button>} />; if (!me.data) return <main style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}><Spin size="large" /></main>; const can = (p: string) => me.data.permissions.includes(p);
  return <MeContext.Provider value={me.data}><Shell pages={pages} groups={GROUPS}><Routes>{pages.map((p) => <Route key={p.path} path={p.path} element={<p.page />} />)}{can('patients.read') && <Route path="/patients/:id" element={<Patient />} />}{can('departments.manage') && <Route path="/departments/:id" element={<Department />} />}{can('billing.read') && <Route path="/billing/:id" element={<Account />} />}{can('lab.read') && <Route path="/lab/:id" element={<LabOrder />} />}{can('clinical.read') && <Route path="/visits/:id" element={<Visit />} />}<Route path="/me" element={<MyLogin />} /><Route path="/notifications" element={<MyNotifications />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></Shell></MeContext.Provider>;
}
const client = new QueryClient({ defaultOptions: { queries: { staleTime: 10_000, retry: (n, e) => n < 2 && !(e instanceof ApiError && e.status >= 400 && e.status < 500) } } });
const Root = () => { const inside = useStore((s) => s.session.inside); const was = useRef(inside); useEffect(() => { if (was.current && !inside) { client.clear(); void client.refetchQueries(); } was.current = inside; }, [inside]); if (useLocation().pathname === '/waiting-room') return <WaitingRoom />; return inside ? <Panel /> : <Login />; };
createRoot(document.getElementById('root')!).render(<StrictMode><Provider store={store}><QueryClientProvider client={client}><Theme><BrowserRouter><Root /></BrowserRouter></Theme></QueryClientProvider></Provider></StrictMode>);
