import React from 'react';
import { Avatar } from './UI';
import { useCRM } from '../context/CRMContext';

const NAV = [
  { id: 'dashboard',   icon: '▦',  label: 'Dashboard'   },
  { id: 'pipeline',    icon: '⬡',  label: 'Pipeline'    },
  { id: 'deals',       icon: '◎',  label: 'Deals'       },
  { id: 'contacts',    icon: '◉',  label: 'Contacts'    },
  { id: 'activities',  icon: '⚡', label: 'Activities'  },
  { id: 'emails',      icon: '✉',  label: 'Emails'      },
  { id: 'reminders',   icon: '🔔', label: 'Reminders'   },
];

export default function Sidebar({ view, setView }) {
  const { currentUser, logout, unreadEmails, pendingReminders } = useCRM();
  const badges = { emails: unreadEmails, reminders: pendingReminders };

  return (
    <div style={{
      width: 220, background: 'var(--surface)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', padding: '24px 0', flexShrink: 0, height: '100vh', position: 'sticky', top: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '0 22px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: 19, fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
          <span style={{ color: 'var(--accent)' }}>◈</span> NexCRM Pro
        </div>
        <div style={{ color: 'var(--muted)', fontSize: 11, marginTop: 3 }}>Sales Intelligence</div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '14px 10px', flex: 1, overflowY: 'auto' }}>
        {NAV.map(item => {
          const badge = badges[item.id];
          const active = view === item.id;
          return (
            <button key={item.id} onClick={() => setView(item.id)} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              width: '100%', background: active ? 'var(--accent)22' : 'transparent',
              color: active ? 'var(--accent)' : 'var(--muted)',
              border: active ? '1px solid var(--accent)33' : '1px solid transparent',
              borderRadius: 10, padding: '10px 13px', cursor: 'pointer',
              fontSize: 14, fontWeight: active ? 600 : 400, marginBottom: 3,
              transition: 'all 0.13s', textAlign: 'left',
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 15 }}>{item.icon}</span>
                {item.label}
              </span>
              {badge > 0 && (
                <span style={{ background: 'var(--red)', color: '#fff', borderRadius: 10, padding: '1px 7px', fontSize: 10, fontWeight: 700 }}>{badge}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: '16px 18px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <Avatar name={currentUser.name} size={34} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>{currentUser.name}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>{currentUser.role}</div>
          </div>
        </div>
        <button onClick={logout} style={{
          width: '100%', background: 'transparent', border: '1px solid var(--border)',
          borderRadius: 8, padding: '7px', color: 'var(--muted)', fontSize: 12,
          cursor: 'pointer', fontFamily: 'var(--font-body)',
          transition: 'all 0.13s',
        }}>Sign Out</button>
      </div>
    </div>
  );
}
