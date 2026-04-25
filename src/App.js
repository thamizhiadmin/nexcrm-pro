import React, { useState } from 'react';
import './index.css';
import { CRMProvider, useCRM } from './context/CRMContext';
import Login      from './components/Login';
import Sidebar    from './components/Sidebar';
import Dashboard  from './components/Dashboard';
import Pipeline   from './components/Pipeline';
import Deals      from './components/Deals';
import Contacts   from './components/Contacts';
import Activities from './components/Activities';
import Emails     from './components/Emails';
import Reminders  from './components/Reminders';

function Notification() {
  const { notification } = useCRM();
  if (!notification) return null;
  const colors = { success: 'var(--green)', error: 'var(--red)', info: 'var(--blue)' };
  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 2000,
      background: 'var(--card)', border: `1px solid ${colors[notification.type]||'var(--green)'}`,
      borderLeft: `4px solid ${colors[notification.type]||'var(--green)'}`,
      borderRadius: 12, padding: '13px 18px', fontSize: 14, fontWeight: 600,
      color: 'var(--text)', boxShadow: '0 8px 32px #0008',
      animation: 'fadeSlideIn 0.25s ease',
      display: 'flex', alignItems: 'center', gap: 10,
    }}>
      <span>{notification.type === 'error' ? '⚠' : '✓'}</span>
      {notification.msg}
    </div>
  );
}

function AppInner() {
  const { isAuthenticated } = useCRM();
  const [view, setView] = useState('dashboard');

  if (!isAuthenticated) return <Login />;

  const views = { dashboard: Dashboard, pipeline: Pipeline, deals: Deals, contacts: Contacts, activities: Activities, emails: Emails, reminders: Reminders };
  const ViewComponent = views[view] || Dashboard;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar view={view} setView={setView} />
      <main style={{ flex: 1, padding: '32px 36px', overflowY: 'auto', maxHeight: '100vh' }}>
        <ViewComponent setView={setView} />
      </main>
      <Notification />
    </div>
  );
}

export default function App() {
  return (
    <CRMProvider>
      <AppInner />
    </CRMProvider>
  );
}
