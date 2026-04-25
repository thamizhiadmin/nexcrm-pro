import React from 'react';
import { STAGE_COLORS } from '../data/mockData';

export const Avatar = ({ name = '', size = 36 }) => {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const hue = (name.charCodeAt(0) || 65) * 7 % 360;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `hsl(${hue},55%,28%)`,
      border: `2px solid hsl(${hue},60%,45%)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.35, fontWeight: 700, color: `hsl(${hue},80%,82%)`,
      fontFamily: 'var(--font-display)', flexShrink: 0,
    }}>{initials}</div>
  );
};

export const Badge = ({ label, color }) => (
  <span style={{
    background: color + '22', color, border: `1px solid ${color}44`,
    borderRadius: 6, padding: '2px 10px', fontSize: 11,
    fontWeight: 600, letterSpacing: '0.04em', whiteSpace: 'nowrap',
  }}>{label}</span>
);

export const StageBadge = ({ stage }) => (
  <Badge label={stage} color={STAGE_COLORS[stage] || '#888'} />
);

export const Card = ({ children, style = {}, onClick, className = '' }) => (
  <div className={className} onClick={onClick} style={{
    background: 'var(--card)', border: '1px solid var(--border)',
    borderRadius: 14, padding: '20px 24px',
    transition: 'all 0.15s', ...style,
  }}>{children}</div>
);

export const StatCard = ({ label, value, sub, color, icon }) => (
  <div style={{
    background: 'var(--card)', border: '1px solid var(--border)',
    borderRadius: 14, padding: '20px 24px', flex: 1, minWidth: 150,
    position: 'relative', overflow: 'hidden',
  }}>
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: color, borderRadius: '14px 14px 0 0' }} />
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <div style={{ color: 'var(--muted)', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
        <div style={{ color: 'var(--text)', fontSize: 26, fontWeight: 800, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ color, fontSize: 12, marginTop: 6 }}>{sub}</div>}
      </div>
      {icon && <div style={{ fontSize: 28, opacity: 0.4 }}>{icon}</div>}
    </div>
  </div>
);

export const Btn = ({ children, onClick, variant = 'primary', size = 'md', style = {}, disabled = false }) => {
  const base = {
    border: 'none', borderRadius: 9, fontFamily: 'var(--font-display)',
    fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.15s', display: 'inline-flex', alignItems: 'center', gap: 6,
    opacity: disabled ? 0.5 : 1,
  };
  const sizes = { sm: { padding: '6px 14px', fontSize: 12 }, md: { padding: '10px 18px', fontSize: 14 }, lg: { padding: '13px 24px', fontSize: 15 } };
  const variants = {
    primary: { background: 'var(--accent)', color: '#fff' },
    ghost: { background: 'transparent', color: 'var(--muted)', border: '1px solid var(--border)' },
    danger: { background: '#ff5e7d22', color: 'var(--red)', border: '1px solid #ff5e7d44' },
    success: { background: '#22d3a522', color: 'var(--green)', border: '1px solid #22d3a544' },
  };
  return <button onClick={!disabled ? onClick : undefined} style={{ ...base, ...sizes[size], ...variants[variant], ...style }}>{children}</button>;
};

export const Modal = ({ title, onClose, children, width = 460 }) => (
  <div onClick={onClose} style={{
    position: 'fixed', inset: 0, background: '#000b', display: 'flex',
    alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16,
  }}>
    <div onClick={e => e.stopPropagation()} className="animate-in" style={{
      background: 'var(--card)', border: '1px solid var(--border)',
      borderRadius: 18, padding: 28, width, maxWidth: '100%', maxHeight: '90vh', overflowY: 'auto',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800 }}>{title}</h2>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: 22, lineHeight: 1, padding: 4 }}>×</button>
      </div>
      {children}
    </div>
  </div>
);

export const FormRow = ({ label, children }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', fontWeight: 600, marginBottom: 6, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{label}</label>
    {children}
  </div>
);

export const ActivityIcon = ({ type, size = 28 }) => {
  const map = { call: { icon: '📞', bg: '#6c63ff' }, email: { icon: '✉️', bg: '#38bdf8' }, meeting: { icon: '🤝', bg: '#f5c542' }, task: { icon: '✅', bg: '#22d3a5' } };
  const { icon, bg } = map[type] || { icon: '📌', bg: '#888' };
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: bg + '22', border: `1px solid ${bg}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.45, flexShrink: 0 }}>{icon}</div>
  );
};

export const fmt = (n) => '$' + Number(n).toLocaleString();

export const priorityColor = { high: 'var(--red)', medium: 'var(--yellow)', low: 'var(--green)' };
