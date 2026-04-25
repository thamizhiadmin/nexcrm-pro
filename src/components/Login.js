import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';

export default function Login() {
  const { login, loginError } = useCRM();
  const [email, setEmail] = useState('alex@nexcrm.io');
  const [password, setPassword] = useState('nexcrm2026');

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-body)', padding: 16,
    }}>
      {/* Background grid */}
      <div style={{
        position: 'fixed', inset: 0, opacity: 0.04,
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '40px 40px', pointerEvents: 'none',
      }} />
      {/* Glow */}
      <div style={{ position: 'fixed', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 400, background: 'radial-gradient(ellipse, #6c63ff18 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="animate-in" style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 20, padding: '40px 44px', width: 420, maxWidth: '100%',
        position: 'relative',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>◈</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text)' }}>
            Nex<span style={{ color: 'var(--accent)' }}>CRM</span> Pro
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>Sales Intelligence Platform</p>
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Email Address</label>
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="you@nexcrm.io" />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Password</label>
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="••••••••"
              onKeyDown={e => e.key === 'Enter' && login(email, password)} />
          </div>

          {loginError && (
            <div style={{ background: '#ff5e7d18', border: '1px solid #ff5e7d44', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: 'var(--red)' }}>
              {loginError}
            </div>
          )}

          <button onClick={() => login(email, password)} style={{
            marginTop: 6, background: 'var(--accent)', color: '#fff', border: 'none',
            borderRadius: 10, padding: '13px', fontSize: 15, fontWeight: 700,
            fontFamily: 'var(--font-display)', cursor: 'pointer', transition: 'background 0.15s',
          }}
            onMouseOver={e => e.target.style.background = 'var(--accent-hover)'}
            onMouseOut={e => e.target.style.background = 'var(--accent)'}
          >
            Sign In to NexCRM →
          </button>
        </div>

        {/* Demo hint */}
        <div style={{ marginTop: 20, padding: '12px 14px', background: 'var(--surface)', borderRadius: 8, fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>
          Demo credentials are pre-filled. Just click Sign In.
        </div>

        {/* Users */}
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Demo Accounts</div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            {[
              { email: 'alex@nexcrm.io', name: 'Alex M.' },
              { email: 'jordan@nexcrm.io', name: 'Jordan L.' },
              { email: 'sam@nexcrm.io', name: 'Sam R.' },
            ].map(u => (
              <button key={u.email} onClick={() => setEmail(u.email)} style={{
                background: email === u.email ? 'var(--accent)22' : 'var(--surface)',
                border: `1px solid ${email === u.email ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: 8, padding: '6px 10px', fontSize: 11, color: email === u.email ? 'var(--accent)' : 'var(--muted)',
                cursor: 'pointer', fontFamily: 'var(--font-body)',
              }}>{u.name}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
