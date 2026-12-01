import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const initialPatients = [
  { id: 1, ward: 'General Ward', bed: '101', patient: 'Patient 101', status: 'CALL', type: 'Nurse assistance', callAt: new Date(Date.now()-6*60000).toISOString(), ackAt: null },
  { id: 2, ward: 'ICU', bed: 'ICU-02', patient: 'Patient ICU-02', status: 'ACKNOWLEDGED', type: 'Nurse assistance', callAt: new Date(Date.now()-13*60000).toISOString(), ackAt: new Date(Date.now()-9*60000).toISOString() },
  { id: 3, ward: 'General Ward', bed: '108', patient: 'Patient 108', status: 'MEDICATION', type: 'Medication request', callAt: new Date(Date.now()-2*60000).toISOString(), ackAt: null }
];
const initialLogs = [
  { id: 1, patient: 'Patient ICU-02', ward: 'ICU', bed: 'ICU-02', event: 'Call acknowledged', status: 'ACKNOWLEDGED', time: new Date(Date.now()-9*60000).toISOString() },
  { id: 2, patient: 'Patient 108', ward: 'General Ward', bed: '108', event: 'Medication request', status: 'MEDICATION', time: new Date(Date.now()-2*60000).toISOString() }
];
const fmt = (value) => value ? new Date(value).toLocaleString() : '—';
const elapsed = (start, end = new Date()) => start ? Math.max(0, Math.floor((new Date(end)-new Date(start))/60000)) + ' min' : '—';
function App() {
  const [page, setPage] = useState('Dashboard');
  const [patients, setPatients] = useState(() => JSON.parse(localStorage.getItem('ncs_patients') || 'null') || initialPatients);
  const [logs, setLogs] = useState(() => JSON.parse(localStorage.getItem('ncs_logs') || 'null') || initialLogs);
  const [form, setForm] = useState({ward:'General Ward', bed:'', patient:''});
  const [toast, setToast] = useState('');
  useEffect(() => localStorage.setItem('ncs_patients', JSON.stringify(patients)), [patients]);
  useEffect(() => localStorage.setItem('ncs_logs', JSON.stringify(logs)), [logs]);
  const active = patients.filter(p => p.status !== 'COMPLETED');
  const addLog = (p, event, status) => setLogs(old => [{id: Date.now(), patient:p.patient, ward:p.ward, bed:p.bed, event, status, time:new Date().toISOString()}, ...old]);
  const notify = (message) => { setToast(message); setTimeout(() => setToast(''), 2600); };
  const createRequest = (type='Nurse assistance') => {
    const bed = prompt('Enter bed number / ID (for example 105):');
    if (!bed?.trim()) return;
    const ward = prompt('Enter ward name:', 'General Ward') || 'General Ward';
    const p = {id:Date.now(), ward, bed:bed.trim(), patient:`Patient ${bed.trim()}`, status:type==='Medication request'?'MEDICATION':'CALL', type, callAt:new Date().toISOString(), ackAt:null};
    setPatients(old => [p, ...old]); addLog(p, type, p.status); notify(`${type} created for bed ${bed.trim()}`);
  };
  const updateStatus = (id, status) => {
    const current = patients.find(p => p.id === id);
    if (!current) return;
    const next = {...current, status, ackAt: status==='ACKNOWLEDGED' ? new Date().toISOString() : current.ackAt};
    setPatients(old => old.map(p => p.id === id ? next : p));
    addLog(next, status==='ACKNOWLEDGED'?'Call acknowledged':'Request completed', status);
    notify(`${current.patient}: ${status.toLowerCase()}`);
  };
  const addBed = (e) => {
    e.preventDefault();
    if (!form.bed.trim() || !form.patient.trim()) return;
    if (patients.some(p => p.bed.toLowerCase()===form.bed.trim().toLowerCase() && p.ward===form.ward)) { notify('That bed already exists'); return; }
    const p={id:Date.now(), ward:form.ward, bed:form.bed.trim(), patient:form.patient.trim(), status:'IDLE', type:'Registered bed', callAt:null, ackAt:null};
    setPatients(old=>[p,...old]); addLog(p,'Bed registered','IDLE'); setForm({...form,bed:'',patient:''}); notify('Bed added to the demo dashboard');
  };
  const removeBed = (id) => { const p=patients.find(x=>x.id===id); if(!p)return; setPatients(old=>old.filter(x=>x.id!==id)); addLog(p,'Bed removed','REMOVED'); };
  const exportCsv = () => {
    const rows=[['Time','Patient','Ward','Bed','Event','Status'],...logs.map(l=>[fmt(l.time),l.patient,l.ward,l.bed,l.event,l.status])];
    const csv=rows.map(r=>r.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); const a=document.createElement('a'); a.href=url; a.download='ncs-event-logs.csv'; a.click(); URL.revokeObjectURL(url);
  };
  const clearDemo = () => { if(confirm('Reset demo data to the original sample?')) {localStorage.removeItem('ncs_patients');localStorage.removeItem('ncs_logs');setPatients(initialPatients);setLogs(initialLogs);notify('Demo data reset');} };
  return <div className="app-shell">
    <header className="topbar"><div className="brand"><div className="brand-mark">N</div><div><div className="brand-title">Nurse Call System</div><div className="brand-sub">Nurse station monitoring</div></div></div><div className="top-right"><span className="demo-pill"><i/> DEMO MODE</span><span className="centre">GTM4Health</span></div></header>
    <nav className="nav">{['Dashboard','Bed Configuration','Event Logs'].map(n=><button key={n} className={page===n?'nav-item active':'nav-item'} onClick={()=>setPage(n)}>{n}</button>)}</nav>
    <main className="main">
      {page==='Dashboard' && <>
        <div className="page-heading"><div><div className="eyebrow">OVERVIEW</div><h1>Dashboard</h1><p>Monitor patient requests and nurse response status.</p></div><div className="heading-actions"><button className="btn btn-light" onClick={()=>createRequest('Medication request')}>＋ Medication request</button><button className="btn btn-primary" onClick={()=>createRequest()}>＋ Simulate patient call</button></div></div>
        <section className="stats"><Stat label="Registered beds" value={patients.length}/><Stat label="Active requests" value={active.filter(p=>p.status!=='IDLE').length}/><Stat label="Awaiting acknowledgement" value={active.filter(p=>p.status==='CALL'||p.status==='MEDICATION').length}/><Stat label="Acknowledged" value={active.filter(p=>p.status==='ACKNOWLEDGED').length}/></section>
        <div className="section-title"><div><h2>Patient request board</h2><p>Sample requests are provided so you can test the website without hardware.</p></div><span className="live-label"><i/> LOCAL DEMO DATA</span></div>
        {active.length===0 ? <div className="empty"><div className="empty-icon">✓</div><h3>No active requests</h3><p>Simulate a patient call to see it here.</p></div> : <div className="patient-grid">{active.map(p=><article className={`patient-card ${p.status.toLowerCase()}`} key={p.id}><div className="card-top"><span className={`status ${p.status.toLowerCase()}`}>{p.status.replace('_',' ')}</span><span className="bed-tag">BED {p.bed}</span></div><h3>{p.patient}</h3><p className="ward-name">{p.ward}</p><div className="request-type">{p.type}</div><div className="card-meta"><div><span>Call time</span><b>{fmt(p.callAt)}</b></div><div><span>Waiting</span><b>{elapsed(p.callAt, p.ackAt || new Date())}</b></div></div><div className="card-actions">{(p.status==='CALL'||p.status==='MEDICATION')&&<button className="btn btn-success" onClick={()=>updateStatus(p.id,'ACKNOWLEDGED')}>Acknowledge</button>}{p.status==='ACKNOWLEDGED'&&<button className="btn btn-dark" onClick={()=>updateStatus(p.id,'COMPLETED')}>Mark completed</button>}<button className="btn btn-outline" onClick={()=>updateStatus(p.id,'COMPLETED')}>Close</button></div></article>)}</div>}
        <div className="notice"><b>Demo limitation:</b> Calls and status changes are simulated in this browser and saved in this browser's local storage. No ESP32, nurse-station hardware, cloud database, buzzer, or real-time alert is connected.</div>
      </>}
      {page==='Bed Configuration' && <>
        <div className="page-heading"><div><div className="eyebrow">SETUP</div><h1>Bed Configuration</h1><p>Add and manage sample beds for the website demonstration.</p></div></div>
        <div className="content-grid"><section className="panel"><h2>Add a bed</h2><p className="muted">This demo uses ward and bed details instead of registering an ESP32 MAC address.</p><form onSubmit={addBed} className="form"><label>Ward<select value={form.ward} onChange={e=>setForm({...form,ward:e.target.value})}><option>General Ward</option><option>ICU</option><option>Emergency</option><option>Paediatric Ward</option><option>Private Ward</option></select></label><label>Bed ID<input required value={form.bed} onChange={e=>setForm({...form,bed:e.target.value})} placeholder="e.g. 105"/></label><label>Patient display name<input required value={form.patient} onChange={e=>setForm({...form,patient:e.target.value})} placeholder="e.g. Patient 105"/></label><button className="btn btn-primary" type="submit">Add bed</button></form></section><section className="panel"><div className="panel-heading"><div><h2>Registered beds</h2><p className="muted">{patients.length} bed entries in this browser</p></div></div><div className="bed-list">{patients.map(p=><div className="bed-row" key={p.id}><div><b>{p.patient}</b><span>{p.ward} · Bed {p.bed}</span></div><button className="btn btn-danger-outline" onClick={()=>removeBed(p.id)}>Remove</button></div>)}</div></section></div>
      </>}
      {page==='Event Logs' && <>
        <div className="page-heading"><div><div className="eyebrow">ACTIVITY</div><h1>Event Logs</h1><p>Review simulated patient calls and nurse actions.</p></div><div className="heading-actions"><button className="btn btn-light" onClick={clearDemo}>Reset demo data</button><button className="btn btn-primary" onClick={exportCsv}>↓ Export CSV</button></div></div>
        <section className="panel table-panel"><div className="panel-heading"><div><h2>System activity</h2><p className="muted">{logs.length} events recorded locally</p></div></div><div className="table-wrap"><table><thead><tr><th>Time</th><th>Patient</th><th>Ward</th><th>Bed</th><th>Event</th><th>Status</th></tr></thead><tbody>{logs.map(l=><tr key={l.id}><td>{fmt(l.time)}</td><td><b>{l.patient}</b></td><td>{l.ward}</td><td>{l.bed}</td><td>{l.event}</td><td><span className={`status ${String(l.status).toLowerCase()}`}>{l.status.replace('_',' ')}</span></td></tr>)}</tbody></table>{logs.length===0&&<div className="empty-small">No events recorded yet.</div>}</div></section>
        <div className="notice">Export CSV downloads the event history from this browser. It is not a server-side Excel report.</div>
      </>}
    </main>
    <footer>© {new Date().getFullYear()} Nurse Call System · Website demonstration only</footer>
    {toast&&<div className="toast">{toast}</div>}
  </div>;
}
function Stat({label,value}) {return <div className="stat"><span>{label}</span><strong>{value}</strong></div>}

createRoot(document.getElementById('root')).render(<App/>);
