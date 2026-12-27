import '@fontsource/atkinson-hyperlegible-next/400.css';
import '@fontsource/atkinson-hyperlegible-next/700.css';
import '@fontsource-variable/bricolage-grotesque';
import './styles.css';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Button, Result, Spin } from 'antd';
import { Ambulance as AmbulanceIcon, ArrowDownUp, ArrowLeftRight, Banknote, Biohazard, Brush, LockKeyhole, Package, Syringe, Wrench, TriangleAlert, CalendarCheck, DatabaseBackup, WalletCards, BarChart3, BedDouble, BriefcaseMedical, Building2, CalendarDays, ClipboardList, CreditCard, FileClock, FlaskConical, Globe, HeartPulse, House, IdCard, KeyRound, Landmark, LayoutGrid, MessageSquareText, MonitorCog, Pill, Scissors, Send, Settings, ShieldCheck, Siren, Stethoscope, Tag, UserRound, Users } from 'lucide-react';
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
import { Payroll } from './pages/payroll';
import { DataPage } from './pages/data';
import { PrivacyPage } from './pages/privacy';
import { EquipmentPage, HousekeepingPage, StorePage, WastePage } from './pages/upkeep';
import { TEXT as PRIVACY } from './text/privacy';
import { TEXT as UPKEEP } from './text/upkeep';
import { TEXT as DATA } from './text/data';
import { HandoverPage, IncidentsPage, MedicineRound } from './pages/safety';
import { TEXT as SAFE } from './text/safety';
import { TEXT as PAY } from './text/payroll';
import { Patient, Patients } from './pages/patients';
import { Pharmacy } from './pages/pharmacy';
import { Admissions, Emergency, Visit } from './pages/visits';
import { Website } from './pages/website';
import { PageDef, Shell } from './shell';
import { store, useStore } from './store';
import { Theme, useHospital } from './theme';
import { Me, MeContext } from './ui';
import { COMMON } from './text/common';
import { TEXT } from './text/main';

const I = { size: 18, strokeWidth: 1.9 };
const PAGES: PageDef[] = [
  { path: '/', label: TEXT.start, icon: <House {...I} />, page: Home, words: TEXT.dashboardHome },
  { path: '/patients', label: COMMON.patients, can: 'patients.read', icon: <UserRound {...I} />, page: Patients, words: TEXT.registerUhid }, { path: '/appointments', label: COMMON.appointments, can: 'appointments.read', icon: <CalendarDays {...I} />, page: Appointments, words: TEXT.queueOpdTokenWalkInBooking }, { path: '/emergency', label: COMMON.emergency, can: 'emergency.manage', icon: <Siren {...I} />, page: Emergency, words: TEXT.triage }, { path: '/ambulance', label: COMMON.ambulance, can: 'ambulance.read', icon: <AmbulanceIcon {...I} />, page: Ambulance, words: TEXT.tripVehicleDriverCallPickUp }, { path: '/admissions', label: COMMON.inpatients, can: 'admissions.read', icon: <BedDouble {...I} />, page: Admissions, words: TEXT.ipdAdmissionDischarge }, { path: '/medicine-round', label: SAFE.round, can: 'nursing.write', icon: <Syringe {...I} />, page: MedicineRound, words: SAFE.roundWords }, { path: '/handover', label: SAFE.handover, can: 'nursing.write', icon: <ArrowLeftRight {...I} />, page: HandoverPage, words: SAFE.handoverWords }, { path: '/operations', label: COMMON.operations, can: 'admissions.read', icon: <Scissors {...I} />, page: Operations, words: TEXT.theatreSurgeryOt },
  { path: '/lab', label: COMMON.laboratory, can: 'lab.read', icon: <FlaskConical {...I} />, page: Laboratory, words: TEXT.testsRadiologyResultsXRay }, { path: '/pharmacy', label: COMMON.pharmacy, can: 'pharmacy.read', icon: <Pill {...I} />, page: Pharmacy, words: TEXT.medicinesStockPurchaseVendors },
  { path: '/billing', label: COMMON.billsAndPayments, can: 'billing.read', icon: <CreditCard {...I} />, page: Billing, words: TEXT.invoiceRefundAdvanceReceipt }, { path: '/payment-gateways', label: COMMON.onlinePayments, can: 'gateways.manage', icon: <WalletCards {...I} />, page: Gateways, words: TEXT.gatewayRazorpayCashfreeUpiKeys }, { path: '/insurance', label: COMMON.insurance, can: 'insurance.manage', icon: <ShieldCheck {...I} />, page: Insurance, words: TEXT.tpaClaim }, { path: '/accounts', label: COMMON.accountsAndReports, can: 'accounts.read', icon: <BarChart3 {...I} />, page: Accounts, words: TEXT.expensesIncomeRevenueCsvExcel },
  { path: '/departments', label: COMMON.departments, can: 'departments.manage', icon: <Building2 {...I} />, page: Departments }, { path: '/doctors', label: COMMON.doctors, can: 'doctors.manage', icon: <Stethoscope {...I} />, page: Doctors, words: TEXT.hoursLeaveSchedule }, { path: '/wards', label: COMMON.wardsAndBeds, can: 'admissions.read', icon: <LayoutGrid {...I} />, page: Wards }, { path: '/services', label: COMMON.servicesAndPrices, can: 'services.manage', icon: <Tag {...I} />, page: Services }, { path: '/website', label: COMMON.website, can: 'website.manage', icon: <Globe {...I} />, page: Website, words: TEXT.pagesFaqPackagesCareers },
  { path: '/staff', label: TEXT.staffLogins, can: 'staff.read', icon: <Users {...I} />, page: Staff, words: TEXT.passwordRoleUsers }, { path: '/attendance', label: COMMON.attendance, can: 'attendance.manage', icon: <CalendarCheck {...I} />, page: AttendancePage, words: TEXT.checkInOutLateRegisterShift }, { path: '/employees', label: COMMON.employees, can: 'hr.manage', icon: <IdCard {...I} />, page: Hr, words: TEXT.attendanceLeaveDutyPlanHr }, { path: '/payroll', label: PAY.payroll, can: 'hr.manage', icon: <Banknote {...I} />, page: Payroll, words: PAY.searchWords }, { path: '/messages', label: COMMON.messages, can: 'notifications.send', icon: <Send {...I} />, page: Messages, words: TEXT.announcementSmsEmailWhatsappPush }, { path: '/feedback', label: COMMON.feedback, can: 'feedback.read', icon: <MessageSquareText {...I} />, page: FeedbackPage }, { path: '/equipment', label: UPKEEP.equipment, can: 'equipment.manage', icon: <Wrench {...I} />, page: EquipmentPage, words: UPKEEP.equipmentWords }, { path: '/housekeeping', label: UPKEEP.housekeeping, icon: <Brush {...I} />, page: HousekeepingPage, words: UPKEEP.housekeepingWords }, { path: '/store', label: UPKEEP.store, icon: <Package {...I} />, page: StorePage, words: UPKEEP.storeWords }, { path: '/waste', label: UPKEEP.waste, can: 'waste.write', icon: <Biohazard {...I} />, page: WastePage, words: UPKEEP.wasteWords }, { path: '/privacy', label: PRIVACY.title, can: 'privacy.manage', icon: <LockKeyhole {...I} />, page: PrivacyPage, words: PRIVACY.words },
  { path: '/incidents', label: SAFE.incidents, icon: <TriangleAlert {...I} />, page: IncidentsPage, words: SAFE.incidentWords },
  { path: '/settings', label: COMMON.hospitalSettings, can: 'settings.manage', icon: <Settings {...I} />, page: SettingsPage, words: TEXT.colourLogoHolidaysOpeningHours }, { path: '/backups', label: COMMON.backupAndRestore, can: 'backups.manage', icon: <DatabaseBackup {...I} />, page: Backups, words: TEXT.saveDataCopyDatabase }, { path: '/data', label: DATA.title, can: 'data.manage', icon: <ArrowDownUp {...I} />, page: DataPage, words: DATA.searchWords }, { path: '/roles', label: COMMON.rolesAndPermissions, can: 'roles.manage', icon: <KeyRound {...I} />, page: RolesPage }, { path: '/audit', label: COMMON.auditLog, can: 'audit.read', icon: <FileClock {...I} />, page: AuditPage }, { path: '/server-log', label: COMMON.serverLog, can: 'logs.read', icon: <MonitorCog {...I} />, page: ServerLogPage },
];
const GROUPS: [string, ReactNode, string[]][] = [[TEXT.care, <HeartPulse {...I} key="1" />, ['/patients', '/appointments', '/emergency', '/ambulance', '/admissions', '/medicine-round', '/handover', '/operations']], [TEXT.labAndPharmacy, <BriefcaseMedical {...I} key="2" />, ['/lab', '/pharmacy']], [TEXT.money, <Landmark {...I} key="3" />, ['/billing', '/payment-gateways', '/insurance', '/accounts']], [COMMON.hospital, <Building2 {...I} key="4" />, ['/departments', '/doctors', '/wards', '/services', '/website', '/incidents']], [UPKEEP.upkeep, <Wrench {...I} key="7" />, ['/equipment', '/housekeeping', '/store', '/waste']], [TEXT.people, <Users {...I} key="5" />, ['/staff', '/attendance', '/employees', '/payroll', '/messages', '/feedback']], [TEXT.system, <ClipboardList {...I} key="6" />, ['/settings', '/data', '/backups', '/roles', '/privacy', '/audit', '/server-log']]];
function Panel() {
  const me = useQuery({ queryKey: ['me'], queryFn: () => api<Me>('GET', '/me'), staleTime: 60_000 }); const hospital = useHospital(); useLive(); const rights = me.data?.permissions; const pages = useMemo(() => PAGES.filter((p) => !p.can || rights?.includes(p.can)), [rights]); useEffect(() => { if (hospital.data) document.title = TEXT.administration(hospital.data.name); }, [hospital.data]);
  if (me.isError) return <Result status="warning" title={me.error.message} extra={<Button type="primary" onClick={() => me.refetch()}>{COMMON.tryAgain}</Button>} />; if (!me.data) return <main style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}><Spin size="large" /></main>; const can = (p: string) => me.data.permissions.includes(p);
  return <MeContext.Provider value={me.data}><Shell pages={pages} groups={GROUPS}><Routes>{pages.map((p) => <Route key={p.path} path={p.path} element={<p.page />} />)}{can('patients.read') && <Route path="/patients/:id" element={<Patient />} />}{can('departments.manage') && <Route path="/departments/:id" element={<Department />} />}{can('billing.read') && <Route path="/billing/:id" element={<Account />} />}{can('lab.read') && <Route path="/lab/:id" element={<LabOrder />} />}{can('clinical.read') && <Route path="/visits/:id" element={<Visit />} />}<Route path="/me" element={<MyLogin />} /><Route path="/notifications" element={<MyNotifications />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></Shell></MeContext.Provider>;
}
const client = new QueryClient({ defaultOptions: { queries: { staleTime: 10_000, retry: (n, e) => n < 2 && !(e instanceof ApiError && e.status >= 400 && e.status < 500) } } });
const Root = () => { const inside = useStore((s) => s.session.inside); const was = useRef(inside); useEffect(() => { if (was.current && !inside) { client.clear(); void client.refetchQueries(); } was.current = inside; }, [inside]); if (useLocation().pathname === '/waiting-room') return <WaitingRoom />; return inside ? <Panel /> : <Login />; };
createRoot(document.getElementById('root')!).render(<StrictMode><Provider store={store}><QueryClientProvider client={client}><Theme><BrowserRouter><Root /></BrowserRouter></Theme></QueryClientProvider></Provider></StrictMode>);
