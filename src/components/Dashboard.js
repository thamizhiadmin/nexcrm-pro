import React from 'react';
import { useCRM } from '../context/CRMContext';
import { StatCard, fmt, StageBadge, Avatar, ActivityIcon } from './UI';
import { STAGE_COLORS } from '../data/mockData';

export default function Dashboard({ setView }) {
  const { deals, contacts, activities, reminders, getContact, currentUser } = useCRM();

  const pipeline = deals.filter(d => !['Won','Lost'].includes(d.stage)).reduce((s,d)=>s+d.value,0);
  const won       = deals.filter(d => d.stage==='Won').reduce((s,d)=>s+d.value,0);
  const winRate   = deals.filter(d=>['Won','Lost'].includes(d.stage)).length
    ? Math.round(deals.filter(d=>d.stage==='Won').length / deals.filter(d=>['Won','Lost'].includes(d.stage)).length * 100)
    : 0;
  const overdue   = reminders.filter(r=>!r.done && r.dueDate <= new Date().toISOString().slice(0,10)).length;

  const recentActivities = [...activities].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  const upcomingDeals    = deals.filter(d=>!['Won','Lost'].includes(d.stage)).sort((a,b)=>b.value-a.value).slice(0,5);

  const stageBreakdown = ['Lead','Qualified','Proposal','Negotiation'].map(s => ({
    stage: s,
    count: deals.filter(d=>d.stage===s).length,
    value: deals.filter(d=>d.stage===s).reduce((sum,d)=>sum+d.value,0),
  }));

  return (
    <div className="animate-in">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>
          Welcome back, {currentUser.name.split(' ')[0]} 👋
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>Here's your sales overview for today</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 28, flexWrap: 'wrap' }}>
        <StatCard label="Pipeline Value"  value={fmt(pipeline)} sub={`${deals.filter(d=>!['Won','Lost'].includes(d.stage)).length} active deals`} color="var(--accent)" icon="⬡" />
        <StatCard label="Won Revenue"     value={fmt(won)}      sub="Total closed"      color="var(--green)"  icon="✓"  />
        <StatCard label="Win Rate"        value={winRate + '%'} sub="Won vs Lost"       color="var(--yellow)" icon="◎"  />
        <StatCard label="Contacts"        value={contacts.length} sub="In database"     color="var(--blue)"   icon="◉"  />
        <StatCard label="Overdue Tasks"   value={overdue}       sub="Need attention"    color="var(--red)"    icon="🔔" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Stage Breakdown */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 22 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 18, fontSize: 15 }}>Pipeline by Stage</h3>
          {stageBreakdown.map(({ stage, count, value }) => {
            const pct = pipeline > 0 ? Math.round(value / pipeline * 100) : 0;
            return (
              <div key={stage} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 13 }}>
                  <span style={{ color: STAGE_COLORS[stage], fontWeight: 600 }}>{stage}</span>
                  <span style={{ color: 'var(--muted)' }}>{count} deal{count !== 1 ? 's' : ''} · {fmt(value)}</span>
                </div>
                <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: STAGE_COLORS[stage], borderRadius: 3, transition: 'width 0.5s' }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Top Deals */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>Top Deals</h3>
            <button onClick={() => setView('pipeline')} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: 12, cursor: 'pointer' }}>View all →</button>
          </div>
          {upcomingDeals.map(deal => {
            const contact = getContact(deal.contactId);
            return (
              <div key={deal.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid var(--border)22' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <Avatar name={contact?.name || '?'} size={28} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>{deal.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>{contact?.company}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: STAGE_COLORS[deal.stage] }}>{fmt(deal.value)}</div>
                  <StageBadge stage={deal.stage} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activities */}
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>Recent Activity</h3>
          <button onClick={() => setView('activities')} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: 12, cursor: 'pointer' }}>View all →</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {recentActivities.map(act => {
            const contact = getContact(act.contactId);
            return (
              <div key={act.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'var(--surface)', borderRadius: 10 }}>
                <ActivityIcon type={act.type} size={34} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{act.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{contact?.name} · {act.date}</div>
                </div>
                <span style={{ fontSize: 11, color: act.done ? 'var(--green)' : 'var(--yellow)', fontWeight: 600 }}>{act.done ? 'Done' : 'Pending'}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
