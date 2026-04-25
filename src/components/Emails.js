import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Avatar, Modal, FormRow, Btn } from './UI';

function ComposeForm({ onSend, onClose }) {
  const { contacts } = useCRM();
  const [form, setForm] = useState({ contactId:'', subject:'', preview:'' });
  const set = (k,v) => setForm(p=>({...p,[k]:v}));
  return (
    <div>
      <FormRow label="To">
        <select value={form.contactId} onChange={e=>set('contactId',Number(e.target.value))}>
          <option value="">Select contact...</option>
          {contacts.map(c=><option key={c.id} value={c.id}>{c.name} &lt;{c.email}&gt;</option>)}
        </select>
      </FormRow>
      <FormRow label="Subject"><input value={form.subject} onChange={e=>set('subject',e.target.value)} placeholder="Email subject..." /></FormRow>
      <FormRow label="Message">
        <textarea value={form.preview} onChange={e=>set('preview',e.target.value)} placeholder="Write your message..." rows={6} style={{ resize:'vertical' }} />
      </FormRow>
      <div style={{display:'flex',gap:10,marginTop:8}}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={()=>{ if(form.contactId && form.subject){ onSend(form); onClose(); }}} style={{flex:1}}>✉ Send Email</Btn>
      </div>
    </div>
  );
}

export default function Emails() {
  const { emails, sendEmail, markEmailRead, getContact } = useCRM();
  const [selected, setSelected]   = useState(null);
  const [compose, setCompose]     = useState(false);
  const [folder, setFolder]       = useState('all');

  const filtered = emails.filter(e => {
    if (folder === 'inbox')   return e.direction === 'inbound';
    if (folder === 'sent')    return e.direction === 'outbound';
    if (folder === 'unread')  return !e.read && e.direction === 'inbound';
    return true;
  }).sort((a,b) => b.date.localeCompare(a.date));

  const unread = emails.filter(e=>!e.read && e.direction==='inbound').length;

  const openEmail = (email) => {
    setSelected(email);
    if (!email.read) markEmailRead(email.id);
  };

  return (
    <div className="animate-in">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:22 }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800 }}>Email</h1>
          <p style={{ color:'var(--muted)', fontSize:13, marginTop:3 }}>{unread} unread messages</p>
        </div>
        <Btn onClick={()=>setCompose(true)}>✉ Compose</Btn>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'200px 1fr', gap:16 }}>
        {/* Folders */}
        <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, padding:12, height:'fit-content' }}>
          {[['all','All Mail',emails.length],['inbox','Inbox',emails.filter(e=>e.direction==='inbound').length],['unread','Unread',unread],['sent','Sent',emails.filter(e=>e.direction==='outbound').length]].map(([id,label,count])=>(
            <button key={id} onClick={()=>setFolder(id)} style={{
              display:'flex', justifyContent:'space-between', alignItems:'center',
              width:'100%', background: folder===id ? 'var(--accent)22' : 'transparent',
              border:`1px solid ${folder===id ? 'var(--accent)33' : 'transparent'}`,
              borderRadius:8, padding:'9px 12px', cursor:'pointer',
              color: folder===id ? 'var(--accent)' : 'var(--muted)', fontSize:13, fontWeight: folder===id ? 600 : 400,
              marginBottom:4, textAlign:'left',
            }}>
              {label}
              {count > 0 && <span style={{ fontSize:11, background: folder===id ? 'var(--accent)' : 'var(--border)', color: folder===id ? '#fff' : 'var(--muted)', borderRadius:10, padding:'1px 7px' }}>{count}</span>}
            </button>
          ))}
        </div>

        {/* Email List */}
        <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:13, overflow:'hidden' }}>
          {filtered.map(email => {
            const contact = getContact(email.contactId);
            const isSelected = selected?.id === email.id;
            return (
              <div key={email.id} onClick={()=>openEmail(email)} style={{
                display:'flex', alignItems:'center', gap:12, padding:'14px 16px',
                borderBottom:'1px solid var(--border)11', cursor:'pointer',
                background: isSelected ? 'var(--card)' : 'transparent',
                transition:'background 0.1s',
                borderLeft: !email.read && email.direction==='inbound' ? '3px solid var(--accent)' : '3px solid transparent',
              }}
                onMouseOver={e=>{ if(!isSelected) e.currentTarget.style.background='var(--card)11'; }}
                onMouseOut={e=>{ if(!isSelected) e.currentTarget.style.background='transparent'; }}>
                <Avatar name={contact?.name||'?'} size={36} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:3 }}>
                    <span style={{ fontSize:13, fontWeight: !email.read && email.direction==='inbound' ? 700 : 500 }}>{contact?.name || 'Unknown'}</span>
                    <span style={{ fontSize:11, color:'var(--muted)' }}>{email.date}</span>
                  </div>
                  <div style={{ fontSize:13, fontWeight: !email.read && email.direction==='inbound' ? 600 : 400, marginBottom:2 }}>{email.subject}</div>
                  <div style={{ fontSize:12, color:'var(--muted)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{email.preview}</div>
                </div>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:4 }}>
                  <span style={{ fontSize:10, color: email.direction==='inbound' ? 'var(--blue)' : 'var(--green)', background: email.direction==='inbound' ? 'var(--blue)18' : 'var(--green)18', borderRadius:6, padding:'2px 7px', fontWeight:600 }}>
                    {email.direction==='inbound' ? '↙ In' : '↗ Sent'}
                  </span>
                  {!email.read && email.direction==='inbound' && <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--accent)' }} />}
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && <div style={{ padding:48, textAlign:'center', color:'var(--muted)' }}>No emails in this folder</div>}
        </div>
      </div>

      {/* Email Detail Modal */}
      {selected && <Modal title="Email Thread" onClose={()=>setSelected(null)} width={580}>
        {(() => {
          const contact = getContact(selected.contactId);
          return (
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16, background:'var(--surface)', borderRadius:10, padding:14 }}>
                <Avatar name={contact?.name||'?'} size={40} />
                <div>
                  <div style={{ fontWeight:700 }}>{contact?.name}</div>
                  <div style={{ fontSize:12, color:'var(--blue)' }}>{contact?.email}</div>
                </div>
                <div style={{ marginLeft:'auto', fontSize:12, color:'var(--muted)' }}>{selected.date}</div>
              </div>
              <div style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:16, marginBottom:12 }}>{selected.subject}</div>
              <div style={{ background:'var(--surface)', borderRadius:10, padding:16, fontSize:14, lineHeight:1.7, color:'var(--text)', minHeight:100 }}>
                {selected.preview}
                {selected.direction === 'inbound' && <div style={{ marginTop:16, fontSize:12, color:'var(--muted)', fontStyle:'italic' }}>— This is a preview of the email thread. Full email integration coming soon.</div>}
              </div>
              <div style={{ display:'flex', gap:8, marginTop:16 }}>
                <Btn onClick={()=>{ setCompose(true); setSelected(null); }}>Reply</Btn>
                <Btn variant="ghost">Forward</Btn>
              </div>
            </div>
          );
        })()}
      </Modal>}

      {compose && <Modal title="Compose Email" onClose={()=>setCompose(false)}>
        <ComposeForm onSend={sendEmail} onClose={()=>setCompose(false)} />
      </Modal>}
    </div>
  );
}
