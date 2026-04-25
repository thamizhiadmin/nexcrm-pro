import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Avatar, Badge, Modal, FormRow, Btn, StageBadge, fmt } from './UI';

const STATUS_COLORS = { Active:'var(--accent)', Prospect:'var(--yellow)', Won:'var(--green)', Lost:'var(--red)' };
const TAG_COLORS    = { Enterprise:'var(--blue)', SaaS:'var(--accent)', Agency:'var(--yellow)', Retail:'var(--orange)', Fintech:'var(--green)' };

function ContactForm({ onSave, onClose, initial = {} }) {
  const [form, setForm] = useState({ name:'', company:'', email:'', phone:'', status:'Prospect', tag:'SaaS', ...initial });
  const set = (k,v) => setForm(p=>({...p,[k]:v}));
  return (
    <div>
      <div style={{display:'flex',gap:12}}>
        <div style={{flex:1}}><FormRow label="Full Name"><input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="Jane Doe" /></FormRow></div>
        <div style={{flex:1}}><FormRow label="Company"><input value={form.company} onChange={e=>set('company',e.target.value)} placeholder="Acme Corp" /></FormRow></div>
      </div>
      <FormRow label="Email"><input type="email" value={form.email} onChange={e=>set('email',e.target.value)} placeholder="jane@acme.com" /></FormRow>
      <FormRow label="Phone"><input value={form.phone} onChange={e=>set('phone',e.target.value)} placeholder="+1 555-0000" /></FormRow>
      <div style={{display:'flex',gap:12}}>
        <div style={{flex:1}}><FormRow label="Status">
          <select value={form.status} onChange={e=>set('status',e.target.value)}>
            {['Prospect','Active','Won','Lost'].map(s=><option key={s}>{s}</option>)}
          </select>
        </FormRow></div>
        <div style={{flex:1}}><FormRow label="Segment">
          <select value={form.tag} onChange={e=>set('tag',e.target.value)}>
            {['Enterprise','SaaS','Agency','Retail','Fintech'].map(t=><option key={t}>{t}</option>)}
          </select>
        </FormRow></div>
      </div>
      <div style={{display:'flex',gap:10,marginTop:8}}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={()=>{ if(form.name){ onSave(form); onClose(); }}} style={{flex:1}}>Save Contact</Btn>
      </div>
    </div>
  );
}

export default function Contacts() {
  const { contacts, addContact, updateContact, deleteContact, getDealsForContact, getEmailsForContact, emails } = useCRM();
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('All');
  const [showAdd, setShowAdd]   = useState(false);
  const [editing, setEditing]   = useState(null);
  const [detail, setDetail]     = useState(null);

  const filtered = contacts.filter(c => {
    const q = search.toLowerCase();
    const matchSearch = c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
    const matchFilter = filter === 'All' || c.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="animate-in">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:22 }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800 }}>Contacts</h1>
          <p style={{ color:'var(--muted)', fontSize:13, marginTop:3 }}>{contacts.length} contacts in database</p>
        </div>
        <Btn onClick={()=>setShowAdd(true)}>+ New Contact</Btn>
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:10, marginBottom:18, flexWrap:'wrap' }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search contacts..." style={{ flex:'0 0 260px', width:260 }} />
        <div style={{ display:'flex', gap:6 }}>
          {['All','Prospect','Active','Won','Lost'].map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{
              background: filter===f ? 'var(--accent)22' : 'var(--surface)',
              border:`1px solid ${filter===f ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius:8, padding:'8px 14px', fontSize:12, fontWeight:600,
              color: filter===f ? 'var(--accent)' : 'var(--muted)', cursor:'pointer',
            }}>{f}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1.5fr 2fr 1.2fr 100px 100px', padding:'11px 18px', borderBottom:'1px solid var(--border)', fontSize:11, color:'var(--muted)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em' }}>
          <span>Name</span><span>Company</span><span>Email</span><span>Phone</span><span>Segment</span><span>Status</span>
        </div>
        {filtered.map(c=>(
          <div key={c.id} onClick={()=>setDetail(c)} style={{
            display:'grid', gridTemplateColumns:'2fr 1.5fr 2fr 1.2fr 100px 100px',
            padding:'13px 18px', borderBottom:'1px solid var(--border)11',
            cursor:'pointer', transition:'background 0.1s', alignItems:'center',
          }}
            onMouseOver={e=>e.currentTarget.style.background='var(--card)'}
            onMouseOut={e=>e.currentTarget.style.background='transparent'}>
            <div style={{ display:'flex', alignItems:'center', gap:9 }}>
              <Avatar name={c.name} size={30} />
              <span style={{ fontWeight:600, fontSize:13 }}>{c.name}</span>
            </div>
            <span style={{ fontSize:13, color:'var(--muted)' }}>{c.company}</span>
            <span style={{ fontSize:12, color:'var(--blue)' }}>{c.email}</span>
            <span style={{ fontSize:12, color:'var(--muted)' }}>{c.phone}</span>
            <Badge label={c.tag} color={TAG_COLORS[c.tag]||'var(--muted)'} />
            <Badge label={c.status} color={STATUS_COLORS[c.status]||'var(--muted)'} />
          </div>
        ))}
        {filtered.length === 0 && <div style={{ padding:32, textAlign:'center', color:'var(--muted)' }}>No contacts found</div>}
      </div>

      {showAdd && <Modal title="New Contact" onClose={()=>setShowAdd(false)}>
        <ContactForm onSave={addContact} onClose={()=>setShowAdd(false)} />
      </Modal>}
      {editing && <Modal title="Edit Contact" onClose={()=>setEditing(null)}>
        <ContactForm initial={editing} onSave={d=>updateContact(editing.id,d)} onClose={()=>setEditing(null)} />
      </Modal>}

      {detail && <Modal title="Contact Profile" onClose={()=>setDetail(null)} width={520}>
        {(() => {
          const cDeals  = getDealsForContact(detail.id);
          const cEmails = getEmailsForContact(detail.id);
          return (
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:20, background:'var(--surface)', borderRadius:12, padding:16 }}>
                <Avatar name={detail.name} size={52} />
                <div>
                  <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:17 }}>{detail.name}</div>
                  <div style={{ fontSize:13, color:'var(--muted)', marginTop:2 }}>{detail.company}</div>
                  <div style={{ display:'flex', gap:8, marginTop:8 }}>
                    <Badge label={detail.status} color={STATUS_COLORS[detail.status]||'var(--muted)'} />
                    <Badge label={detail.tag} color={TAG_COLORS[detail.tag]||'var(--muted)'} />
                  </div>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:16 }}>
                <div style={{ background:'var(--surface)', borderRadius:9, padding:12 }}><div style={{ fontSize:10, color:'var(--muted)', textTransform:'uppercase', marginBottom:3 }}>Email</div><div style={{ fontSize:13, color:'var(--blue)' }}>{detail.email}</div></div>
                <div style={{ background:'var(--surface)', borderRadius:9, padding:12 }}><div style={{ fontSize:10, color:'var(--muted)', textTransform:'uppercase', marginBottom:3 }}>Phone</div><div style={{ fontSize:13 }}>{detail.phone}</div></div>
              </div>
              {cDeals.length > 0 && <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:12, color:'var(--muted)', fontWeight:600, textTransform:'uppercase', marginBottom:8, letterSpacing:'0.06em' }}>Deals ({cDeals.length})</div>
                {cDeals.map(d=>(
                  <div key={d.id} style={{ display:'flex', justifyContent:'space-between', padding:'8px 12px', background:'var(--surface)', borderRadius:8, marginBottom:6 }}>
                    <span style={{ fontSize:13 }}>{d.name}</span>
                    <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                      <span style={{ fontSize:13, fontWeight:700, color:'var(--accent)' }}>{fmt(d.value)}</span>
                      <StageBadge stage={d.stage} />
                    </div>
                  </div>
                ))}
              </div>}
              {cEmails.length > 0 && <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:12, color:'var(--muted)', fontWeight:600, textTransform:'uppercase', marginBottom:8, letterSpacing:'0.06em' }}>Recent Emails ({cEmails.length})</div>
                {cEmails.slice(0,3).map(e=>(
                  <div key={e.id} style={{ padding:'8px 12px', background:'var(--surface)', borderRadius:8, marginBottom:6 }}>
                    <div style={{ fontSize:12, fontWeight:600 }}>{e.subject}</div>
                    <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>{e.date} · {e.direction}</div>
                  </div>
                ))}
              </div>}
              <div style={{ display:'flex', gap:8 }}>
                <Btn variant="ghost" size="sm" onClick={()=>{ setEditing(detail); setDetail(null); }}>Edit</Btn>
                <Btn variant="danger" size="sm" onClick={()=>{ deleteContact(detail.id); setDetail(null); }}>Delete</Btn>
              </div>
            </div>
          );
        })()}
      </Modal>}
    </div>
  );
}
