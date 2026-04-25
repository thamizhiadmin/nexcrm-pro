import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Avatar, fmt, Modal, FormRow, Btn, StageBadge } from './UI';
import { STAGES, STAGE_COLORS } from '../data/mockData';

function DealForm({ onSave, onClose, initial = {} }) {
  const { contacts } = useCRM();
  const [form, setForm] = useState({ name:'', contactId:'', value:'', stage:'Lead', closeDate:'', probability:20, ...initial });
  const set = (k,v) => setForm(p=>({...p,[k]:v}));
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
      <FormRow label="Deal Name"><input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="e.g. Acme Corp Revamp" /></FormRow>
      <FormRow label="Contact">
        <select value={form.contactId} onChange={e=>set('contactId',Number(e.target.value))}>
          <option value="">Select contact...</option>
          {contacts.map(c=><option key={c.id} value={c.id}>{c.name} — {c.company}</option>)}
        </select>
      </FormRow>
      <div style={{display:'flex',gap:12}}>
        <div style={{flex:1}}><FormRow label="Value ($)"><input type="number" value={form.value} onChange={e=>set('value',e.target.value)} placeholder="0" /></FormRow></div>
        <div style={{flex:1}}><FormRow label="Stage">
          <select value={form.stage} onChange={e=>set('stage',e.target.value)}>
            {STAGES.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </FormRow></div>
      </div>
      <div style={{display:'flex',gap:12}}>
        <div style={{flex:1}}><FormRow label="Close Date"><input type="date" value={form.closeDate} onChange={e=>set('closeDate',e.target.value)} /></FormRow></div>
        <div style={{flex:1}}><FormRow label="Probability (%)"><input type="number" min="0" max="100" value={form.probability} onChange={e=>set('probability',e.target.value)} /></FormRow></div>
      </div>
      <div style={{display:'flex',gap:10,marginTop:8}}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={()=>{ if(form.name && form.value) { onSave({...form,value:Number(form.value),contactId:Number(form.contactId),probability:Number(form.probability)}); onClose(); }}} style={{flex:1}}>Save Deal</Btn>
      </div>
    </div>
  );
}

export default function Pipeline() {
  const { deals, moveDeal, addDeal, updateDeal, deleteDeal, getContact } = useCRM();
  const [dragId, setDragId]     = useState(null);
  const [dragOver, setDragOver] = useState(null);
  const [showAdd, setShowAdd]   = useState(false);
  const [editing, setEditing]   = useState(null);
  const [detail, setDetail]     = useState(null);

  return (
    <div className="animate-in">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
        <div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:800 }}>Deal Pipeline</h1>
          <p style={{ color:'var(--muted)', fontSize:13, marginTop:3 }}>Drag & drop deals to update stage</p>
        </div>
        <Btn onClick={()=>setShowAdd(true)}>+ New Deal</Btn>
      </div>

      <div style={{ display:'flex', gap:12, overflowX:'auto', paddingBottom:16, alignItems:'flex-start' }}>
        {STAGES.map(stage => {
          const stageDeals = deals.filter(d=>d.stage===stage);
          const stageVal   = stageDeals.reduce((s,d)=>s+d.value,0);
          const isOver     = dragOver === stage;
          return (
            <div key={stage}
              onDragOver={e=>{ e.preventDefault(); setDragOver(stage); }}
              onDragLeave={()=>setDragOver(null)}
              onDrop={()=>{ moveDeal(dragId, stage); setDragId(null); setDragOver(null); }}
              style={{
                minWidth:210, flex:'0 0 210px',
                background: isOver ? 'var(--accent)11' : 'var(--surface)',
                border: `1px solid ${isOver ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius:13, padding:12, transition:'all 0.15s',
              }}>
              {/* Column header */}
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                <div style={{ display:'flex', alignItems:'center', gap:7 }}>
                  <div style={{ width:8, height:8, borderRadius:'50%', background:STAGE_COLORS[stage] }} />
                  <span style={{ fontSize:13, fontWeight:700, fontFamily:'var(--font-display)' }}>{stage}</span>
                </div>
                <span style={{ fontSize:11, color:'var(--muted)', background:'var(--bg)', borderRadius:20, padding:'2px 8px' }}>{stageDeals.length}</span>
              </div>
              <div style={{ fontSize:12, color:STAGE_COLORS[stage], fontWeight:600, marginBottom:12 }}>{fmt(stageVal)}</div>

              {/* Cards */}
              {stageDeals.map(deal => {
                const contact = getContact(deal.contactId);
                return (
                  <div key={deal.id} draggable
                    onDragStart={()=>setDragId(deal.id)}
                    onDragEnd={()=>{ setDragId(null); setDragOver(null); }}
                    onClick={()=>setDetail(deal)}
                    style={{
                      background:'var(--card)', border:'1px solid var(--border)',
                      borderRadius:10, padding:12, marginBottom:9, cursor:'grab',
                      transition:'all 0.13s', opacity: dragId===deal.id ? 0.4 : 1,
                      borderLeft: `3px solid ${STAGE_COLORS[stage]}`,
                    }}>
                    <div style={{ fontSize:13, fontWeight:600, marginBottom:6, lineHeight:1.3 }}>{deal.name}</div>
                    <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:8 }}>
                      <Avatar name={contact?.name||'?'} size={20} />
                      <span style={{ fontSize:11, color:'var(--muted)' }}>{contact?.name}</span>
                    </div>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                      <span style={{ fontSize:15, fontWeight:700, color:STAGE_COLORS[stage], fontFamily:'var(--font-display)' }}>{fmt(deal.value)}</span>
                      <span style={{ fontSize:11, color:'var(--muted)', background:'var(--surface)', borderRadius:6, padding:'2px 7px' }}>{deal.probability}%</span>
                    </div>
                    {deal.closeDate && <div style={{ fontSize:10, color:'var(--muted)', marginTop:6 }}>Close: {deal.closeDate}</div>}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {showAdd && <Modal title="New Deal" onClose={()=>setShowAdd(false)}>
        <DealForm onSave={addDeal} onClose={()=>setShowAdd(false)} />
      </Modal>}

      {editing && <Modal title="Edit Deal" onClose={()=>setEditing(null)}>
        <DealForm initial={editing} onSave={d=>updateDeal(editing.id,d)} onClose={()=>setEditing(null)} />
      </Modal>}

      {detail && <Modal title="Deal Detail" onClose={()=>setDetail(null)}>
        {(() => {
          const contact = getContact(detail.contactId);
          return (
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:18, background:'var(--surface)', borderRadius:10, padding:14 }}>
                <Avatar name={contact?.name||'?'} size={44} />
                <div>
                  <div style={{ fontWeight:700, fontSize:15 }}>{detail.name}</div>
                  <div style={{ fontSize:12, color:'var(--muted)' }}>{contact?.name} · {contact?.company}</div>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:16 }}>
                {[['Value', fmt(detail.value), STAGE_COLORS[detail.stage]], ['Stage', detail.stage, STAGE_COLORS[detail.stage]], ['Probability', detail.probability+'%', 'var(--yellow)'], ['Close Date', detail.closeDate||'—', 'var(--blue)']].map(([label,val,color])=>(
                  <div key={label} style={{ background:'var(--surface)', borderRadius:10, padding:12 }}>
                    <div style={{ fontSize:10, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:4 }}>{label}</div>
                    <div style={{ fontSize:16, fontWeight:700, color, fontFamily:'var(--font-display)' }}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{ display:'flex', gap:8 }}>
                <Btn variant="ghost" size="sm" onClick={()=>{ setEditing(detail); setDetail(null); }}>Edit</Btn>
                <Btn variant="danger" size="sm" onClick={()=>{ deleteDeal(detail.id); setDetail(null); }}>Delete</Btn>
                <div style={{ flex:1 }} />
                {STAGES.filter(s=>s!==detail.stage).map(s=>(
                  <Btn key={s} variant="ghost" size="sm"
                    style={{ border:`1px solid ${STAGE_COLORS[s]}44`, color:STAGE_COLORS[s] }}
                    onClick={()=>{ moveDeal(detail.id,s); setDetail(p=>({...p,stage:s})); }}>
                    → {s}
                  </Btn>
                ))}
              </div>
            </div>
          );
        })()}
      </Modal>}
    </div>
  );
}
