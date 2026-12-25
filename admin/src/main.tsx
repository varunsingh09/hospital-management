import '@fontsource/atkinson-hyperlegible-next/400.css';
import '@fontsource/atkinson-hyperlegible-next/700.css';
import './styles.css';
import { ApartmentOutlined, AuditOutlined, DashboardOutlined, FileTextOutlined, HomeOutlined, KeyOutlined, MailOutlined, SettingOutlined, TagsOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { App, Button, ConfigProvider, Layout, Menu, Result, Spin } from 'antd';
import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { api, ApiError, logOut } from './api';
import { Department, Departments, Services, SettingsPage, Wards } from './pages/facility';
import { AuditPage, Dashboard, MyLogin, RolesPage, ServerLogPage, Staff } from './pages/hospital';
import { Bell, Messages, MyNotifications } from './pages/messages';
import { Login } from './pages/login';
import { Patient, Patients } from './pages/patients';
import { store, useStore } from './store';
import { Me, MeContext, words } from './ui';

const PAGES = [
  { path: '/', label: 'Dashboard', can: 'reports.read', icon: <DashboardOutlined />, page: Dashboard }, { path: '/patients', label: 'Patients', can: 'patients.read', icon: <UserOutlined />, page: Patients }, { path: '/wards', label: 'Wards and beds', can: 'admissions.read', icon: <HomeOutlined />, page: Wards }, { path: '/departments', label: 'Departments', can: 'departments.manage', icon: <ApartmentOutlined />, page: Departments }, { path: '/services', label: 'Services and prices', can: 'services.manage', icon: <TagsOutlined />, page: Services },
  { path: '/staff', label: 'Staff', can: 'staff.read', icon: <TeamOutlined />, page: Staff }, { path: '/messages', label: 'Messages', can: 'notifications.send', icon: <MailOutlined />, page: Messages }, { path: '/roles', label: 'Roles and permissions', can: 'roles.manage', icon: <KeyOutlined />, page: RolesPage }, { path: '/settings', label: 'Hospital settings', can: 'settings.manage', icon: <SettingOutlined />, page: SettingsPage }, { path: '/audit', label: 'Audit log', can: 'audit.read', icon: <AuditOutlined />, page: AuditPage }, { path: '/server-log', label: 'Server log', can: 'logs.read', icon: <FileTextOutlined />, page: ServerLogPage },
];
function Panel() {
  const me = useQuery({ queryKey: ['me'], queryFn: () => api<Me>('GET', '/me'), staleTime: 60_000 }); const hospital = useQuery({ queryKey: ['hospital'], queryFn: () => api('GET', '/hospital') }); const { pathname } = useLocation(); const navigate = useNavigate();
  useEffect(() => { if (hospital.data) document.title = `${hospital.data.name} administration`; }, [hospital.data]);
  if (me.isError) return <Result status="warning" title={me.error.message} extra={<Button type="primary" onClick={() => me.refetch()}>Try again</Button>} />; if (!me.data) return <main style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}><Spin size="large" /></main>;
  const pages = PAGES.filter((p) => me.data.permissions.includes(p.can)); const selected = `/${pathname.split('/')[1]}`;
  return <MeContext.Provider value={me.data}><Layout style={{ minHeight: '100vh', background: '#fff' }}>
    <Layout.Sider width={248} breakpoint="lg" collapsedWidth={0} theme="light" className="side"><div className="brand"><svg width="34" height="20" viewBox="0 0 34 20" aria-hidden><rect width="34" height="20" rx="10" fill="#0b5cad" /><path d="M17 5v10M12 10h10" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" /></svg><span style={{ flex: 1 }}>{hospital.data?.name}</span><Bell /></div>
      <nav><Menu mode="inline" selectedKeys={[selected]} onClick={(e) => navigate(e.key)} style={{ border: 0 }} items={pages.map((p) => ({ key: p.path, label: p.label, icon: p.icon }))} /></nav>
      <div className="me"><b>{me.data.name}</b><span>{words(me.data.role)}</span><Button type="link" style={{ padding: 0 }} onClick={() => navigate('/me')}>My login</Button> <Button type="link" style={{ paddingInline: 12 }} onClick={() => logOut()}>Log out</Button></div></Layout.Sider>
    <Layout.Content style={{ padding: 'clamp(16px, 3vw, 36px)', minWidth: 0 }}><Routes>{pages.map((p) => <Route key={p.path} path={p.path} element={<p.page />} />)}{me.data.permissions.includes('patients.read') && <Route path="/patients/:id" element={<Patient />} />}{me.data.permissions.includes('departments.manage') && <Route path="/departments/:id" element={<Department />} />}<Route path="/me" element={<MyLogin />} /><Route path="/notifications" element={<MyNotifications />} /><Route path="*" element={<Navigate to={pages[0]?.path ?? '/me'} replace />} /></Routes></Layout.Content></Layout></MeContext.Provider>;
}
const client = new QueryClient({ defaultOptions: { queries: { staleTime: 10_000, retry: (n, e) => n < 2 && !(e instanceof ApiError && e.status >= 400 && e.status < 500) } } });
const Root = () => { const inside = useStore((s) => s.session.inside); useEffect(() => { if (!inside) client.clear(); }, [inside]); return inside ? <Panel /> : <Login />; };
createRoot(document.getElementById('root')!).render(<StrictMode><Provider store={store}><QueryClientProvider client={client}><ConfigProvider theme={{ token: { colorPrimary: '#0b5cad', colorLink: '#0b5cad', colorInfo: '#0b5cad', colorText: '#14263a', colorError: '#b3261e', fontFamily: "'Atkinson Hyperlegible Next', sans-serif", fontSize: 15, borderRadius: 8 }, components: { Table: { headerBg: '#f3f7fb' }, Menu: { itemSelectedBg: '#e6f0fa', itemHeight: 44 } } }}><App><BrowserRouter><Root /></BrowserRouter></App></ConfigProvider></QueryClientProvider></Provider></StrictMode>);
