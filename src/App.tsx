import { useMemo, useState } from 'react';
import PrintIntake from './components/PrintIntake';
import PhoneConnect from './components/PhoneConnect';
import type { ReactNode } from 'react';
import { Activity, ArrowUpRight, Bell, Check, CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Clock3, CloudUpload, CreditCard, FileCheck2, FileText, Fingerprint, HardDrive, LayoutDashboard, LifeBuoy, LockKeyhole, Menu, MoreHorizontal, Plus, Printer, QrCode, RefreshCw, Search, Settings2, ShieldCheck, ShieldEllipsis, Smartphone, Sparkles, Wifi, X, Zap } from 'lucide-react';

type View = 'overview' | 'jobs' | 'devices' | 'privacy' | 'kiosk' | 'intake' | 'connect';
type JobStatus = 'Completed' | 'Printing' | 'Queued' | 'Failed';
type Job = { id: string; document: string; kiosk: string; time: string; pages: number; amount: number; status: JobStatus };
const initialJobs: Job[] = [
  { id: 'SP-24081', document: 'Application_Form.pdf', kiosk: 'SP-KSK-001', time: '10:42 AM', pages: 4, amount: 8, status: 'Completed' },
  { id: 'SP-24080', document: 'Semester_Marksheet.pdf', kiosk: 'SP-KSK-002', time: '10:38 AM', pages: 2, amount: 4, status: 'Printing' },
  { id: 'SP-24079', document: 'Rental_Agreement.pdf', kiosk: 'SP-KSK-001', time: '10:31 AM', pages: 12, amount: 60, status: 'Queued' },
  { id: 'SP-24078', document: 'PAN_Application.pdf', kiosk: 'SP-KSK-003', time: '10:19 AM', pages: 3, amount: 6, status: 'Completed' },
  { id: 'SP-24077', document: 'Project_Report.pdf', kiosk: 'SP-KSK-002', time: '10:04 AM', pages: 28, amount: 140, status: 'Failed' },
];
const navigation: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'jobs', label: 'Print jobs', icon: FileText },
  { id: 'devices', label: 'Kiosk devices', icon: Printer },
  { id: 'privacy', label: 'Privacy center', icon: ShieldCheck },
  { id: 'kiosk', label: 'Kiosk simulator', icon: Smartphone },
  { id: 'intake', label: 'Document intake', icon: CloudUpload },
  { id: 'connect', label: 'Phone ↔ kiosk Wi-Fi', icon: Wifi },
];

function Status({ value }: { value: JobStatus | 'Online' | 'Attention' }) {
  return <span className={'status ' + value.toLowerCase()}><i />{value}</span>;
}
function Heading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
function App() {
  const [view, setView] = useState<View>('overview');
  const [jobs, setJobs] = useState(initialJobs);
  const [query, setQuery] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [toast, setToast] = useState('');
  const [step, setStep] = useState(1);
  const [file, setFile] = useState('My_document.pdf');
  const [copies, setCopies] = useState(1);
  const [mode, setMode] = useState<'mono' | 'colour'>('mono');
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2600); };
  const filtered = useMemo(() => jobs.filter((job) => (job.id + ' ' + job.document + ' ' + job.kiosk + ' ' + job.status).toLowerCase().includes(query.toLowerCase())), [jobs, query]);
  const addJob = () => {
    const job: Job = { id: 'SP-' + (24100 + jobs.length), document: file, kiosk: 'SP-KSK-001', time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }), pages: 3, amount: (mode === 'mono' ? 2 : 8) * 3 * copies, status: 'Queued' };
    setJobs((current) => [job, ...current]); setStep(4); notify('Sample print job added to the local queue.');
  };
  const title = navigation.find((item) => item.id === view)?.label || 'Overview';
  return <div className="shell">
    <aside className={'sidebar ' + (mobileNav ? 'open' : '')}>
      <div className="brand"><div className="brand-icon"><Printer size={20}/></div><div><b>secureprint<span>.</span></b><small>BHARAT PLATFORM</small></div><button className="icon-btn close-nav" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace"><div className="workspace-avatar">SB</div><div><b>SecurePrint Bharat</b><small>Workspace · Demo</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{navigation.map(({id,label,icon:Icon}) => <button key={id} className={'nav-item ' + (view === id ? 'active' : '')} onClick={() => {setView(id);setMobileNav(false);}}><Icon size={18}/><span>{label}</span>{id === 'jobs' && <em>{jobs.length}</em>}{id === 'kiosk' && <small>DEMO</small>}</button>)}</nav>
      <div className="nav-label manage-label">MANAGE</div>
      <nav><button className="nav-item" onClick={() => notify('Settings are planned for a later milestone.')}><Settings2 size={18}/><span>Settings</span></button><button className="nav-item" onClick={() => notify('Help center will be added during pilot readiness.')}><LifeBuoy size={18}/><span>Help & support</span></button></nav>
      <div className="sidebar-bottom"><div className="privacy-mini"><ShieldEllipsis size={19}/><div><b>Privacy-first by design</b><small>Prototype controls only</small></div></div><div className="profile"><div className="profile-avatar">AT</div><div><b>Platform Admin</b><small>Demo workspace</small></div><MoreHorizontal size={18}/></div></div>
    </aside>
    {mobileNav && <button className="scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}
    <main className="main">
      <header className="topbar"><div className="crumb"><button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)}><Menu size={20}/></button><span>Workspace</span><ChevronRight size={14}/><b>{title}</b></div><div className="top-actions"><div className="demo-tag"><i/>DEMO ENVIRONMENT</div><button className="icon-btn bell" onClick={() => setNotifications(!notifications)}><Bell size={18}/><i/></button>{notifications && <div className="notification"><b>You're all caught up</b><p>System alerts and kiosk events will appear here.</p></div>}<div className="top-avatar">AT</div></div></header>
      <div className="content">
        {view === 'overview' && <Overview jobs={jobs} navigate={setView}/>}
        {view === 'jobs' && <Jobs jobs={filtered} query={query} setQuery={setQuery}/>}
        {view === 'devices' && <Devices notify={notify}/>}
        {view === 'privacy' && <Privacy/>}
        {view === 'kiosk' && <Kiosk step={step} setStep={setStep} file={file} setFile={setFile} copies={copies} setCopies={setCopies} mode={mode} setMode={setMode} addJob={addJob} notify={notify}/>}
        {view === 'intake' && <PrintIntake notify={notify}/>}
        {view === 'connect' && <PhoneConnect/>}
      </div>
    </main>
    {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>;
}
function Metric({ label, value, note, icon: Icon, tone = '' }: { label: string; value: string; note: string; icon: typeof FileText; tone?: string }) {
  return <div className="metric"><div className="metric-head"><span>{label}</span><i><Icon size={17}/></i></div><strong className="metric-value">{value}</strong><div className="metric-note"><span className={tone}>{tone === 'up' ? <ArrowUpRight size={13}/> : null}{note}</span></div></div>;
}
function Overview({ jobs, navigate }: { jobs: Job[]; navigate: (v: View) => void }) {
  const completed = jobs.filter((job) => job.status === 'Completed').length;
  return <><Heading eyebrow="COMMAND CENTER" title="Good morning, Admin" description="Here's what's happening across your SecurePrint demo network today." action={<button className="btn primary" onClick={() => navigate('kiosk')}><Plus size={16}/>Launch kiosk demo</button>}/>
    <div className="prototype-alert"><div className="alert-icon"><Sparkles size={18}/></div><div><b>You're exploring the SecurePrint prototype</b><span>All jobs, payments, device states and privacy events are sample data. No document is transmitted and no printer or payment service is connected.</span></div><label>SIMULATED</label></div>
    <div className="metrics">
      <Metric label="Print jobs today" value={String(jobs.length).padStart(2,'0')} note="Sample job records" icon={FileText} tone="up"/>
      <Metric label="Completed jobs" value={String(completed).padStart(2,'0')} note="Successful sample jobs" icon={CheckCircle2}/>
      <Metric label="Gross print value" value={'₹' + jobs.reduce((sum,job) => sum + job.amount,0)} note="Not actual revenue" icon={CreditCard}/>
      <Metric label="Kiosks online" value="02 / 03" note="1 device needs attention" icon={Printer} tone="warning"/>
    </div>
    <div className="columns">
      <section className="panel jobs-panel"><div className="panel-head"><div><h2>Recent print jobs</h2><p>Latest activity across demo kiosks</p></div><button className="link-btn" onClick={() => navigate('jobs')}>View all <ChevronRight size={15}/></button></div><div className="table-scroll"><table><thead><tr><th>JOB / DOCUMENT</th><th>KIOSK</th><th>TIME</th><th>AMOUNT</th><th>STATUS</th></tr></thead><tbody>{jobs.slice(0,5).map(job => <tr key={job.id}><td><div className="doc-cell"><i><FileText size={16}/></i><div><b>{job.document}</b><small>{job.id} · {job.pages} pages</small></div></div></td><td className="mono">{job.kiosk}</td><td>{job.time}</td><td className="amount">₹{job.amount}</td><td><Status value={job.status}/></td></tr>)}</tbody></table></div></section>
      <section className="panel network"><div className="panel-head"><div><h2>Device network</h2><p>Demo kiosk health</p></div><button className="icon-btn" onClick={() => navigate('devices')}><ArrowUpRight size={17}/></button></div><div className="network-number">02 <span>/ 03</span><small><i/> 2 devices reporting online</small></div><div className="device-mini"><i><Printer size={16}/></i><div><b>Campus Hub</b><small>SP-KSK-001 · Agartala</small></div><Status value="Online"/></div><div className="device-mini"><i><Printer size={16}/></i><div><b>City Centre</b><small>SP-KSK-002 · Agartala</small></div><Status value="Online"/></div><div className="device-mini"><i><Printer size={16}/></i><div><b>North Tripura Pilot</b><small>SP-KSK-003 · Low paper</small></div><Status value="Attention"/></div><button className="panel-footer" onClick={() => navigate('devices')}>Manage kiosk devices <ArrowUpRight size={14}/></button></section>
    </div>
    <div className="lower-columns"><section className="panel activity-panel"><div className="panel-head"><div><h2>Operational activity</h2><p>Illustrative events from the prototype</p></div><span className="live-label"><i/> LIVE SIMULATION</span></div><div className="activity-row"><i className="activity-green"><Check size={15}/></i><div><b>Print job completed</b><small>SP-24081 · Application_Form.pdf</small></div><time>10:42 AM</time></div><div className="activity-row"><i className="activity-blue"><Printer size={15}/></i><div><b>Printer status updated</b><small>SP-KSK-002 · Printing in progress</small></div><time>10:38 AM</time></div><div className="activity-row"><i className="activity-purple"><ShieldCheck size={15}/></i><div><b>Privacy session closed</b><small>Sample event · no real file deletion performed</small></div><time>10:35 AM</time></div></section>
      <section className="pilot-card"><div className="pilot-icon"><Zap size={20}/></div><div className="eyebrow">YOUR NEXT STEP</div><h2>Experience the customer journey.</h2><p>Walk through a simulated print session, from document selection to a sample job receipt.</p><button className="btn light" onClick={() => navigate('kiosk')}>Open kiosk simulator <ChevronRight size={16}/></button></section></div>
    <div className="footnote"><LockKeyhole size={13}/> Prototype workspace · Sample metrics are illustrative and are not evidence of live operations.</div>
  </>;
}
function Jobs({ jobs, query, setQuery }: { jobs: Job[]; query: string; setQuery: (v: string) => void }) {
  return <><Heading eyebrow="OPERATIONS" title="Print jobs" description="Review and track document jobs in the simulated kiosk network." action={<span className="count-chip">{jobs.length} records</span>}/><section className="panel full-panel"><div className="toolbar"><div className="search"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search job, document or kiosk..."/>{query && <button onClick={() => setQuery('')}><X size={14}/></button>}</div><button className="btn outline" onClick={() => setQuery('')}><RefreshCw size={15}/>Reset filters</button></div><div className="table-scroll"><table><thead><tr><th>JOB / DOCUMENT</th><th>KIOSK</th><th>TIME</th><th>PAGES</th><th>AMOUNT</th><th>STATUS</th></tr></thead><tbody>{jobs.map(job => <tr key={job.id}><td><div className="doc-cell"><i><FileText size={16}/></i><div><b>{job.document}</b><small>{job.id}</small></div></div></td><td className="mono">{job.kiosk}</td><td>{job.time}</td><td>{job.pages}</td><td className="amount">₹{job.amount}</td><td><Status value={job.status}/></td></tr>)}</tbody></table>{jobs.length === 0 && <div className="empty"><Search size={23}/><b>No matching jobs</b><span>Try another search term.</span></div>}</div></section><div className="footnote"><CircleHelp size={13}/> Job records are held in browser memory only and reset when the page is refreshed.</div></>;
}
function Devices({ notify }: { notify: (s: string) => void }) {
  const devices = [{id:'SP-KSK-001',name:'Campus Hub',location:'Agartala, Tripura',state:'Online' as const,model:'Demo Laser Printer',paper:'78%',last:'Just now'},{id:'SP-KSK-002',name:'City Centre',location:'Agartala, Tripura',state:'Online' as const,model:'Demo Multi-function',paper:'46%',last:'2 min ago'},{id:'SP-KSK-003',name:'North Tripura Pilot',location:'Dharmanagar, Tripura',state:'Attention' as const,model:'Demo Laser Printer',paper:'Low',last:'18 min ago'}];
  return <><Heading eyebrow="INFRASTRUCTURE" title="Kiosk devices" description="A single view of device connectivity, printer health and consumable status." action={<button className="btn primary" onClick={() => notify('Device registration will be enabled with the device-agent milestone.')}><Plus size={16}/>Register device</button>}/><div className="device-stats"><div><span>Registered devices</span><b>03</b></div><div><span>Online</span><b className="green-text">02</b></div><div><span>Needs attention</span><b className="amber-text">01</b></div><div><span>Offline</span><b>00</b></div></div><div className="device-grid">{devices.map(device => <section className="panel device-card" key={device.id}><div className="device-card-top"><i><Printer size={21}/></i><Status value={device.state}/></div><h2>{device.name}</h2><small className="mono">{device.id}</small><p>{device.location}</p><div className="detail"><span>Printer profile</span><b>{device.model}</b></div><div className="detail"><span>Paper level</span><b className={device.paper === 'Low' ? 'amber-text' : ''}>{device.paper}</b></div><div className="detail"><span>Last heartbeat</span><b>{device.last}</b></div><button className="link-btn detail-link" onClick={() => notify(device.id + ': simulated device only. Hardware controls are not connected.')}>View device details <ChevronRight size={15}/></button></section>)}</div><div className="footnote"><Wifi size={13}/> Device health is illustrative. No physical printer is connected to this prototype.</div></>;
}
function Privacy() {
  const controls = [{icon:LockKeyhole,title:'Encrypted transport',description:'TLS is required for real service traffic.',state:'Design requirement'},{icon:HardDrive,title:'Ephemeral document storage',description:'Temporary file lifecycle and storage isolation.',state:'Planned'},{icon:Clock3,title:'Session expiry',description:'Expire abandoned upload and print sessions.',state:'Planned'},{icon:FileCheck2,title:'Deletion evidence',description:'Record deletion outcomes from the storage layer.',state:'Planned'},{icon:Fingerprint,title:'Access control',description:'Role-based access and kiosk-scoped authorization.',state:'Planned'}];
  return <><Heading eyebrow="TRUST & SAFETY" title="Privacy center" description="The controls we intend to build into SecurePrint. This page tracks design intent, not compliance certification." action={<span className="count-chip">DESIGN BASELINE</span>}/><div className="privacy-hero"><i><ShieldCheck size={25}/></i><div><div className="eyebrow">PRIVACY BY DESIGN</div><h2>Make document privacy observable.</h2><p>SecurePrint is being designed to minimize document exposure during public printing. Each control must be implemented and tested before it is described as operational.</p></div></div><div className="control-list">{controls.map(({icon:Icon,title,description,state}) => <div className="panel control" key={title}><i><Icon size={19}/></i><div><b>{title}</b><span>{description}</span></div><label className={state === 'Planned' ? 'planned' : ''}>{state}</label></div>)}</div><div className="disclaimer"><LockKeyhole size={16}/><p><b>Important:</b> This prototype does not upload, encrypt, print or erase real customer documents. It does not establish DPDP Act compliance, third-party audit status or a verified deletion guarantee.</p></div></>;
}
function Kiosk({step,setStep,file,setFile,copies,setCopies,mode,setMode,addJob,notify}:{step:number;setStep:(n:number)=>void;file:string;setFile:(s:string)=>void;copies:number;setCopies:(n:number)=>void;mode:'mono'|'colour';setMode:(s:'mono'|'colour')=>void;addJob:()=>void;notify:(s:string)=>void}) {
  const price = (mode === 'mono' ? 2 : 8) * 3 * copies;
  return <><Heading eyebrow="CUSTOMER EXPERIENCE" title="Kiosk simulator" description="Preview the customer-side flow using a clearly labelled local simulation." action={<span className="count-chip">NO HARDWARE CONNECTED</span>}/><div className="kiosk-layout"><div><div className="steps">{['Select','Configure','Review','Complete'].map((label,i)=><button key={label} className={step === i+1 ? 'current' : step > i+1 ? 'done' : ''} onClick={() => setStep(i+1)}><i>{step > i+1 ? <Check size={13}/> : i+1}</i>{label}</button>)}</div><section className="panel kiosk"><header><div className="kiosk-brand"><span className="brand-icon"><Printer size={15}/></span><b>SecurePrint</b></div><span>EN <ChevronDown size={12}/></span></header>
    {step === 1 && <div className="kiosk-content"><i className="upload-icon"><CloudUpload size={27}/></i><div className="eyebrow">WELCOME TO SECUREPRINT</div><h2>Print with confidence.</h2><p>Choose a sample document to begin your printing session.</p><label className="field-label">DOCUMENT NAME</label><input className="file-input" value={file} onChange={e => setFile(e.target.value)} placeholder="Enter a sample filename"/><div className="hint"><FileText size={16}/>Demo file selection only. No file is uploaded.</div><button className="btn primary wide" disabled={!file.trim()} onClick={() => setStep(2)}>Continue <ChevronRight size={16}/></button></div>}
    {step === 2 && <div className="kiosk-content"><div className="eyebrow">PRINT PREFERENCES</div><h2>Make it yours.</h2><p>Choose how you'd like your document printed.</p><button className={'option ' + (mode==='mono'?'chosen':'')} onClick={() => setMode('mono')}><span><b>Black & white</b><small>Economical · ₹2 / page</small></span><i>{mode==='mono'&&<Check size={14}/>}</i></button><button className={'option ' + (mode==='colour'?'chosen':'')} onClick={() => setMode('colour')}><span><b>Colour print</b><small>Full colour · ₹8 / page</small></span><i>{mode==='colour'&&<Check size={14}/>}</i></button><div className="copy-row"><span>Copies</span><div><button onClick={() => setCopies(Math.max(1,copies-1))}>−</button><b>{copies}</b><button onClick={() => setCopies(Math.min(10,copies+1))}>+</button></div></div><div className="kiosk-actions"><button className="btn outline" onClick={() => setStep(1)}>Back</button><button className="btn primary" onClick={() => setStep(3)}>Review order <ChevronRight size={15}/></button></div></div>}
    {step === 3 && <div className="kiosk-content"><i className="upload-icon"><FileCheck2 size={25}/></i><div className="eyebrow">ORDER SUMMARY</div><h2>Ready to print?</h2><p>Check your sample order before adding it to the demo queue.</p><div className="summary-row"><span>Document</span><b>{file}</b></div><div className="summary-row"><span>Print mode</span><b>{mode==='mono'?'Black & white':'Colour'}</b></div><div className="summary-row"><span>Pages × copies</span><b>3 × {copies}</b></div><div className="summary-total"><span>Estimated total</span><b>₹{price}</b></div><div className="payment-note"><QrCode size={17}/>Payment is simulated. No UPI request or money transfer will occur.</div><div className="kiosk-actions"><button className="btn outline" onClick={() => setStep(2)}>Back</button><button className="btn primary" onClick={addJob}>Simulate print job <ChevronRight size={15}/></button></div></div>}
    {step === 4 && <div className="kiosk-content complete"><i><Check size={28}/></i><div className="eyebrow">DEMO SESSION COMPLETE</div><h2>Job added to queue.</h2><p>Your sample print job has been added to the local dashboard state.</p><div className="receipt"><div><span>Sample job</span><b>New job created</b></div><div><span>Amount (simulated)</span><b>₹{price}</b></div><div><span>Document</span><b>{file}</b></div></div><div className="payment-note"><ShieldCheck size={17}/>No document was transmitted, no payment was collected and no printer was activated.</div><button className="btn primary wide" onClick={() => {setStep(1);setCopies(1);setMode('mono');setFile('My_document.pdf');}}>Start another demo <RefreshCw size={15}/></button></div>}
    </section><div className="kiosk-foot"><LockKeyhole size={13}/>Prototype mode · Customer documents are not collected.</div></div>
    <aside className="kiosk-aside"><section className="panel side-info"><i><Activity size={18}/></i><h3>Session environment</h3><div><span>Environment</span><b>Local simulation</b></div><div><span>Payment gateway</span><b className="amber-text">Not connected</b></div><div><span>Printer agent</span><b className="amber-text">Not connected</b></div><div><span>Document storage</span><b>Not enabled</b></div></section><div className="tip"><Sparkles size={17}/><div><b>Prototype note</b><p>This flow validates the customer experience before we connect secure storage, payment verification and physical printer hardware.</p></div></div><button className="link-btn" onClick={() => {setStep(1);notify('Kiosk demo reset.');}}><RefreshCw size={14}/>Reset simulator</button></aside></div></>;
}
export default App;
