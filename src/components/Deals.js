import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Avatar, fmt, StageBadge, Btn, Modal } from './UI';
import { STAGES } from '../data/mockData';

export default function Deals() {
  const { deals, contacts, addDeal, updateDeal, deleteDeal, getContact } = useCRM();
  const [search, setSearch]   = useState('');
  const [stage, setStage]     = useState('All');
  const [sort, setSort]       = useState('value');
  const [showAdd, setShowAdd] = useState(false);
  const [detail, setDetail]   = useState(null);

  const filtered = deals.filter(d => {
    const q = search.toLowerCase();
    const contact = getContact(d.contactId);
    const matchSearch = d.name.toLowerCase().includes(q) || (contact?.name||'').toLowerCase().includes(q);
    const matchStage  = stage === 'All' || d.stage === stage;
    return matchSearch && matchStage;
  }).sort((a,b) => {
    if (sort === 'value')     return b.value - a.value;
    if (sort === 'name')      return a.name.localeCompare(b.name);
    if (sort === 'closeDate') return (a.closeDate||'').localeCompare(b.closeDate||'');
    return 0;
  });

  const totalValue = filtered.reduce((s,d)=>s+d.value,0);

  return (
    <div className="animate-in">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:22 }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800 }}>All Deals</h1>
          <p style={{ color:'var(--muted)', fontSize:13, marginTop:3 }}>{filtered.length} deals · {fmt(totalValue)} total value</p>
        </div>
        <Btn onClick={()=>setShowAdd(true)}>+ New Deal</Btn>
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:10, marginBottom:18, flexWrap:'wrap', alignItems:'center' }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search deals..." style={{ flex:'0 0 240px' }} />
        <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
          {['All',...STAGES].map(s=>(
            <button key={s} onClick={()=>setStage(s)} style={{
              padding:'7px 12px', borderRadius:8, fontSize:11, fontWeight:600, cursor:'pointer',
              background: stage===s ? 'var(--accent)22' : 'var(--surface)',
              border:`1px solid ${stage===s ? 'var(--accent)' : 'var(--border)'}`,
              color: stage===s ? 'var(--accent)' : 'var(--muted)',
            }}>{s}</button>
          ))}
        </div>
        <div style={{ marginLeft:'auto', display:'flex', gap:6, alignItems:'center' }}>
          <span style={{ fontSize:12, color:'var(--muted)' }}>Sort:</span>
          {[['value','Value'],['name','Name'],['closeDate','Close Date']].map(([v,l])=>(
            <button key={v} onClick={()=>setSort(v)} style={{
              padding:'6px 10px', borderRadius:7, fontSize:11, cursor:'pointer',
              background: sort===v ? 'var(--card)' : 'transparent',
              border:`1px solid ${sort===v ? 'var(--border)' : 'transparent'}`,
              color: sort===v ? 'var(--text)' : 'var(--muted)',
            }}>{l}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:'2.5fr 1.5fr 1fr 100px 80px 100px', padding:'10px 18px', borderBottom:'1px solid var(--border)', fontSize:11, color:'var(--muted)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em' }}>
          <span>Deal</span><span>Contact</span><span>Value</span><span>Stage</span><span>Prob.</span><span>Close Date</span>
        </div>
        {filtered.map(deal => {
          const contact = getContact(deal.contactId);
          return (
            <div key={deal.id} onClick={()=>setDetail(deal)} style={{
              display:'grid', gridTemplateColumns:'2.5fr 1.5fr 1fr 100px 80px 100px',
              padding:'13px 18px', borderBottom:'1px solid var(--border)11',
              cursor:'pointer', transition:'background 0.1s', alignItems:'center',
            }}
              onMouseOver={e=>e.currentTarget.style.background='var(--card)'}
              onMouseOut={e=>e.currentTarget.style.background='transparent'}>
              <div>
                <div style={{ fontWeight:600, fontSize:13 }}>{deal.name}</div>
                {contact && <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>{contact.company}</div>}
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <Avatar name={contact?.name||'?'} size={24} />
                <span style={{ fontSize:12, color:'var(--muted)' }}>{contact?.name||'—'}</span>
              </div>
              <span style={{ fontWeight:700, fontSize:14, color:'var(--green)', fontFamily:'var(--font-display)' }}>{fmt(deal.value)}</span>
              <StageBadge stage={deal.stage} />
              <div style={{ display:'flex', alignItems:'center', gap:5 }}>
                <div style={{ height:4, width:40, background:'var(--border)', borderRadius:2, overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${deal.probability}%`, background:'var(--accent)', borderRadius:2 }} />
                </div>
                <span style={{ fontSize:11, color:'var(--muted)' }}>{deal.probability}%</span>
              </div>
              <span style={{ fontSize:12, color:'var(--muted)' }}>{deal.closeDate||'—'}</span>
            </div>
          );
        })}
        {filtered.length === 0 && <div style={{ padding:40, textAlign:'center', color:'var(--muted)' }}>No deals found</div>}
      </div>

      {detail && <Modal title="Deal Detail" onClose={()=>setDetail(null)}>
        {(() => {
          const contact = getContact(detail.contactId);
          return (
            <div>
              <div style={{ background:'var(--surface)', borderRadius:10, padding:14, marginBottom:16 }}>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:18, marginBottom:4 }}>{detail.name}</div>
                {contact && <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <Avatar name={contact.name} size={24} />
                  <span style={{ fontSize:13, color:'var(--muted)' }}>{contact.name} · {contact.company}</span>
                </div>}
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:16 }}>
                {[['Value',fmt(detail.value),'var(--green)'],['Stage',detail.stage,'var(--accent)'],['Probability',detail.probability+'%','var(--yellow)'],['Close Date',detail.closeDate||'—','var(--blue)']].map(([l,v,c])=>(
                  <div key={l} style={{ background:'var(--surface)', borderRadius:9, padding:12 }}>
                    <div style={{ fontSize:10, color:'var(--muted)', textTransform:'uppercase', marginBottom:3 }}>{l}</div>
                    <div style={{ fontSize:16, fontWeight:700, color:c, fontFamily:'var(--font-display)' }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <Btn variant="danger" size="sm" onClick={()=>{ deleteDeal(detail.id); setDetail(null); }}>Delete</Btn>
              </div>
            </div>
          );
        })()}
      </Modal>}
    </div>
  );
}
