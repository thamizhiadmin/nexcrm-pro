import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { ActivityIcon, Modal, FormRow, Btn, Avatar } from './UI';

function ActivityForm({ onSave, onClose }) {
  const { deals, contacts } = useCRM();
  const [form, setForm] = useState({ type:'call', title:'', note:'', dealId:'', contactId:'', date: new Date().toISOString().slice(0,10) });
  const set = (k,v) => setForm(p=>({...p,[k]:v}));
  return (
    <div>
      <FormRow label="Activity Type">
        <div style={{ display:'flex', gap:8 }}>
          {['call','email','meeting','task'].map(t=>(
            <button key={t} onClick={()=>set('type',t)} style={{
              flex:1, padding:'9px 0', borderRadius:8, border:`1px solid ${form.type===t ? 'var(--accent)' : 'var(--border)'}`,
              background: form.type===t ? 'var(--accent)22' : 'var(--surface)',
              color: form.type===t ? 'var(--accent)' : 'var(--muted)',
              cursor:'pointer', fontSize:12, fontWeight:600, textTransform:'capitalize',
            }}>{t}</button>
          ))}
        </div>
      </FormRow>
      <FormRow label="Title"><input value={form.title} onChange={e=>set('title',e.target.value)} placeholder="Activity summary..." /></FormRow>
      <FormRow label="Notes"><textarea value={form.note} onChange={e=>set('note',e.target.value)} placeholder="Additional details..." rows={3} style={{ resize:'vertical' }} /></FormRow>
      <div style={{display:'flex',gap:12}}>
        <div style={{flex:1}}><FormRow label="Contact">
          <select value={form.contactId} onChange={e=>set('contactId',Number(e.target.value))}>
            <option value="">Select contact...</option>
            {contacts.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </FormRow></div>
        <div style={{flex:1}}><FormRow label="Deal">
          <select value={form.dealId} onChange={e=>set('dealId',Number(e.target.value))}>
            <option value="">Select deal...</option>
            {deals.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </FormRow></div>
      </div>
      <FormRow label="Date"><input type="date" value={form.date} onChange={e=>set('date',e.target.value)} /></FormRow>
      <div style={{display:'flex',gap:10,marginTop:8}}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={()=>{ if(form.title){ onSave(form); onClose(); }}} style={{flex:1}}>Log Activity</Btn>
      </div>
    </div>
  );
}

export default function Activities() {
  const { activities, toggleActivity, deleteActivity, addActivity, getContact, getDeal } = useCRM();
  const [filter, setFilter]   = useState('all');
  const [typeFilter, setType] = useState('all');
  const [showAdd, setShowAdd] = useState(false);

  const filtered = activities.filter(a => {
    const matchStatus = filter === 'all' || (filter === 'pending' ? !a.done : a.done);
    const matchType   = typeFilter === 'all' || a.type === typeFilter;
    return matchStatus && matchType;
  }).sort((a,b) => b.date.localeCompare(a.date));

  return (
    <div className="animate-in">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:22 }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800 }}>Activity Log</h1>
          <p style={{ color:'var(--muted)', fontSize:13, marginTop:3 }}>Track all calls, emails, meetings & tasks</p>
        </div>
        <Btn onClick={()=>setShowAdd(true)}>+ Log Activity</Btn>
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:8, marginBottom:18, flexWrap:'wrap' }}>
        {[['all','All'],['pending','Pending'],['done','Done']].map(([v,l])=>(
          <button key={v} onClick={()=>setFilter(v)} style={{
            padding:'7px 14px', borderRadius:8, fontSize:12, fontWeight:600, cursor:'pointer',
            background: filter===v ? 'var(--accent)22' : 'var(--surface)',
            border:`1px solid ${filter===v ? 'var(--accent)' : 'var(--border)'}`,
            color: filter===v ? 'var(--accent)' : 'var(--muted)',
          }}>{l}</button>
        ))}
        <div style={{ width:1, background:'var(--border)', margin:'0 4px' }} />
        {['all','call','email','meeting','task'].map(t=>(
          <button key={t} onClick={()=>setType(t)} style={{
            padding:'7px 14px', borderRadius:8, fontSize:12, fontWeight:600, cursor:'pointer',
            background: typeFilter===t ? 'var(--surface)' : 'transparent',
            border:`1px solid ${typeFilter===t ? 'var(--border)' : 'transparent'}`,
            color: typeFilter===t ? 'var(--text)' : 'var(--muted)',
            textTransform:'capitalize',
          }}>{t === 'all' ? 'All Types' : t}</button>
        ))}
      </div>

      {/* Activity List */}
      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {filtered.map(act => {
          const contact = getContact(act.contactId);
          const deal    = getDeal(act.dealId);
          return (
            <div key={act.id} style={{
              background:'var(--card)', border:`1px solid var(--border)`,
              borderRadius:12, padding:'14px 18px',
              display:'flex', alignItems:'center', gap:14,
              opacity: act.done ? 0.65 : 1, transition:'opacity 0.15s',
              borderLeft: act.done ? '3px solid var(--green)' : '3px solid var(--accent)',
            }}>
              <ActivityIcon type={act.type} size={38} />
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:3 }}>
                  <span style={{ fontWeight:600, fontSize:14, textDecoration: act.done ? 'line-through' : 'none' }}>{act.title}</span>
                  <span style={{ fontSize:10, color:'var(--muted)', background:'var(--surface)', borderRadius:6, padding:'2px 7px', textTransform:'capitalize' }}>{act.type}</span>
                </div>
                {act.note && <div style={{ fontSize:12, color:'var(--muted)', marginBottom:4 }}>{act.note}</div>}
                <div style={{ display:'flex', gap:12, fontSize:11, color:'var(--muted)' }}>
                  {contact && <span style={{ display:'flex', alignItems:'center', gap:4 }}><Avatar name={contact.name} size={14} />{contact.name}</span>}
                  {deal && <span>📁 {deal.name}</span>}
                  <span>📅 {act.date}</span>
                </div>
              </div>
              <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                <button onClick={()=>toggleActivity(act.id)} style={{
                  background: act.done ? 'var(--green)22' : 'var(--surface)',
                  border:`1px solid ${act.done ? 'var(--green)' : 'var(--border)'}`,
                  borderRadius:8, padding:'6px 12px', fontSize:12, fontWeight:600,
                  color: act.done ? 'var(--green)' : 'var(--muted)', cursor:'pointer',
                }}>{act.done ? '✓ Done' : 'Mark Done'}</button>
                <button onClick={()=>deleteActivity(act.id)} style={{ background:'none', border:'none', color:'var(--muted)', fontSize:16, cursor:'pointer', padding:'4px 6px' }}>×</button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && <div style={{ textAlign:'center', color:'var(--muted)', padding:48 }}>No activities found</div>}
      </div>

      {showAdd && <Modal title="Log Activity" onClose={()=>setShowAdd(false)}>
        <ActivityForm onSave={addActivity} onClose={()=>setShowAdd(false)} />
      </Modal>}
    </div>
  );
}
