import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Badge, Modal, FormRow, Btn, priorityColor } from './UI';

function ReminderForm({ onSave, onClose }) {
  const { deals, contacts } = useCRM();
  const [form, setForm] = useState({ title:'', dueDate:'', time:'09:00', priority:'medium', dealId:'', contactId:'' });
  const set = (k,v) => setForm(p=>({...p,[k]:v}));
  return (
    <div>
      <FormRow label="Reminder Title"><input value={form.title} onChange={e=>set('title',e.target.value)} placeholder="e.g. Follow up with Sara" /></FormRow>
      <div style={{display:'flex',gap:12}}>
        <div style={{flex:1}}><FormRow label="Due Date"><input type="date" value={form.dueDate} onChange={e=>set('dueDate',e.target.value)} /></FormRow></div>
        <div style={{flex:1}}><FormRow label="Time"><input type="time" value={form.time} onChange={e=>set('time',e.target.value)} /></FormRow></div>
      </div>
      <FormRow label="Priority">
        <div style={{ display:'flex', gap:8 }}>
          {['low','medium','high'].map(p=>(
            <button key={p} onClick={()=>set('priority',p)} style={{
              flex:1, padding:'9px 0', borderRadius:8,
              border:`1px solid ${form.priority===p ? priorityColor[p] : 'var(--border)'}`,
              background: form.priority===p ? priorityColor[p]+'22' : 'var(--surface)',
              color: form.priority===p ? priorityColor[p] : 'var(--muted)',
              cursor:'pointer', fontSize:12, fontWeight:600, textTransform:'capitalize',
            }}>{p}</button>
          ))}
        </div>
      </FormRow>
      <div style={{display:'flex',gap:12}}>
        <div style={{flex:1}}><FormRow label="Contact">
          <select value={form.contactId} onChange={e=>set('contactId',Number(e.target.value))}>
            <option value="">Optional...</option>
            {contacts.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </FormRow></div>
        <div style={{flex:1}}><FormRow label="Deal">
          <select value={form.dealId} onChange={e=>set('dealId',Number(e.target.value))}>
            <option value="">Optional...</option>
            {deals.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </FormRow></div>
      </div>
      <div style={{display:'flex',gap:10,marginTop:8}}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={()=>{ if(form.title && form.dueDate){ onSave(form); onClose(); }}} style={{flex:1}}>Set Reminder</Btn>
      </div>
    </div>
  );
}

export default function Reminders() {
  const { reminders, addReminder, toggleReminder, deleteReminder, getContact, getDeal } = useCRM();
  const [showAdd, setShowAdd]   = useState(false);
  const [filter, setFilter]     = useState('all');
  const today = new Date().toISOString().slice(0,10);

  const filtered = reminders.filter(r => {
    if (filter === 'today')    return r.dueDate === today && !r.done;
    if (filter === 'overdue')  return r.dueDate < today && !r.done;
    if (filter === 'upcoming') return r.dueDate > today && !r.done;
    if (filter === 'done')     return r.done;
    return true;
  }).sort((a,b) => a.dueDate.localeCompare(b.dueDate));

  const overdueCount  = reminders.filter(r=>!r.done && r.dueDate < today).length;
  const todayCount    = reminders.filter(r=>!r.done && r.dueDate === today).length;
  const upcomingCount = reminders.filter(r=>!r.done && r.dueDate > today).length;

  return (
    <div className="animate-in">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:22 }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800 }}>Reminders</h1>
          <p style={{ color:'var(--muted)', fontSize:13, marginTop:3 }}>Stay on top of follow-ups and tasks</p>
        </div>
        <Btn onClick={()=>setShowAdd(true)}>🔔 Add Reminder</Btn>
      </div>

      {/* Summary pills */}
      <div style={{ display:'flex', gap:10, marginBottom:20 }}>
        {[['overdue','Overdue',overdueCount,'var(--red)'],['today','Today',todayCount,'var(--yellow)'],['upcoming','Upcoming',upcomingCount,'var(--green)']].map(([id,label,count,color])=>(
          <div key={id} onClick={()=>setFilter(id)} style={{
            background: filter===id ? color+'22' : 'var(--card)',
            border:`1px solid ${filter===id ? color : 'var(--border)'}`,
            borderRadius:12, padding:'12px 18px', cursor:'pointer', flex:1,
            transition:'all 0.15s',
          }}>
            <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--font-display)', color }}>{count}</div>
            <div style={{ fontSize:12, color:'var(--muted)', marginTop:2 }}>{label}</div>
          </div>
        ))}
        <div onClick={()=>setFilter('all')} style={{
          background: filter==='all' ? 'var(--accent)22' : 'var(--card)',
          border:`1px solid ${filter==='all' ? 'var(--accent)' : 'var(--border)'}`,
          borderRadius:12, padding:'12px 18px', cursor:'pointer',
          transition:'all 0.15s',
        }}>
          <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--font-display)', color:'var(--accent)' }}>{reminders.length}</div>
          <div style={{ fontSize:12, color:'var(--muted)', marginTop:2 }}>All</div>
        </div>
      </div>

      {/* Reminder Cards */}
      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {filtered.map(r => {
          const contact = getContact(r.contactId);
          const deal    = getDeal(r.dealId);
          const isOverdue = !r.done && r.dueDate < today;
          const isToday   = !r.done && r.dueDate === today;
          const borderColor = r.done ? 'var(--green)' : isOverdue ? 'var(--red)' : isToday ? 'var(--yellow)' : 'var(--border)';

          return (
            <div key={r.id} style={{
              background:'var(--card)', border:`1px solid var(--border)`,
              borderLeft:`4px solid ${borderColor}`,
              borderRadius:12, padding:'14px 18px',
              display:'flex', alignItems:'center', gap:14,
              opacity: r.done ? 0.6 : 1, transition:'opacity 0.15s',
            }}>
              <button onClick={()=>toggleReminder(r.id)} style={{
                width:22, height:22, borderRadius:'50%', flexShrink:0,
                background: r.done ? 'var(--green)' : 'transparent',
                border:`2px solid ${r.done ? 'var(--green)' : 'var(--border)'}`,
                cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center',
                color:'#fff', fontSize:12, transition:'all 0.15s',
              }}>{r.done ? '✓' : ''}</button>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                  <span style={{ fontWeight:600, fontSize:14, textDecoration: r.done ? 'line-through' : 'none' }}>{r.title}</span>
                  <Badge label={r.priority} color={priorityColor[r.priority]} />
                  {isOverdue && <Badge label="Overdue" color="var(--red)" />}
                  {isToday && <Badge label="Today" color="var(--yellow)" />}
                </div>
                <div style={{ display:'flex', gap:12, fontSize:12, color:'var(--muted)' }}>
                  <span>📅 {r.dueDate} at {r.time}</span>
                  {contact && <span>👤 {contact.name}</span>}
                  {deal && <span>📁 {deal.name}</span>}
                </div>
              </div>
              <button onClick={()=>deleteReminder(r.id)} style={{ background:'none', border:'none', color:'var(--muted)', fontSize:18, cursor:'pointer', padding:'4px 6px' }}>×</button>
            </div>
          );
        })}
        {filtered.length === 0 && <div style={{ textAlign:'center', color:'var(--muted)', padding:48, background:'var(--card)', borderRadius:13, border:'1px solid var(--border)' }}>No reminders in this category</div>}
      </div>

      {showAdd && <Modal title="New Reminder" onClose={()=>setShowAdd(false)}>
        <ReminderForm onSave={addReminder} onClose={()=>setShowAdd(false)} />
      </Modal>}
    </div>
  );
}
