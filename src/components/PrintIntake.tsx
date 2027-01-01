import { useEffect, useMemo, useState } from 'react';
import { Activity, AlertCircle, CheckCircle2, CloudUpload, FileText, LockKeyhole, Printer, ShieldCheck } from 'lucide-react';
import { inspectPdf, parsePageSelection } from '../lib/pdf';
import { createStoredPrintJob, type PrintOptions } from '../lib/printJobs';
import { supabaseConfigured } from '../lib/supabase';
import { runMockPrint, type MockPrintStatus } from '../lib/mockPrinter';

type Props = { notify: (message: string) => void };

export default function PrintIntake({ notify }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [pageCount, setPageCount] = useState(0);
  const [pageSelection, setPageSelection] = useState('all');
  const [copies, setCopies] = useState(1);
  const [colorMode, setColorMode] = useState<'mono' | 'colour'>('mono');
  const [sides, setSides] = useState<'single' | 'double'>('single');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [jobId, setJobId] = useState('');
  const [mockStatus, setMockStatus] = useState<MockPrintStatus | ''>('');
  const [mockBusy, setMockBusy] = useState(false);

  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  const selectedPages = useMemo(() => {
    if (!pageCount) return [];
    try { return parsePageSelection(pageSelection, pageCount); } catch { return []; }
  }, [pageSelection, pageCount]);
  const rate = colorMode === 'mono' ? 2 : 8;
  const estimate = selectedPages.length * copies * rate;
  const selectionError = pageCount > 0 && selectedPages.length === 0 ? 'Enter a valid page range.' : '';

  async function handleFile(nextFile?: File) {
    if (!nextFile) return;
    setError(''); setJobId(''); setMockStatus('');
    try {
      const pages = await inspectPdf(nextFile);
      const url = URL.createObjectURL(nextFile);
      setPreviewUrl((current) => { if (current) URL.revokeObjectURL(current); return url; });
      setFile(nextFile);
      setPageCount(pages);
      setPageSelection('all');
      notify('PDF inspected in this browser. No file has been uploaded yet.');
    } catch (issue) {
      setFile(null); setPageCount(0); setPreviewUrl('');
      setError(issue instanceof Error ? issue.message : 'Unable to inspect this PDF.');
    }
  }

  async function submit() {
    if (!file || !selectedPages.length || !supabaseConfigured) return;
    setBusy(true); setError('');
    try {
      const options: PrintOptions = { pageCount, selectedPages, copies, colorMode, sides };
      const createdId = await createStoredPrintJob(file, options);
      setJobId(createdId);
      notify('Document uploaded to private storage and print job saved.');
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : 'The upload could not be completed.');
    } finally {
      setBusy(false);
    }
  }

  async function simulatePrint() {
    setMockBusy(true);
    try { await runMockPrint(setMockStatus); }
    finally { setMockBusy(false); }
  }

  return <>
    <div className="page-heading"><div><div className="eyebrow">MILESTONE 2 · DOCUMENT HANDLING</div><h1>Secure document intake</h1><p>Inspect a PDF, choose print settings and create a private, persistent print job.</p></div><span className="count-chip">PDF · UP TO 5 MB</span></div>
    <div className="prototype-alert"><div className="alert-icon"><ShieldCheck size={18}/></div><div><b>Private intake is being enabled</b><span>PDF inspection happens in your browser. Upload is enabled only when the dedicated SecurePrint Supabase project is configured. No payment or physical printer is connected in this milestone.</span></div><label>{supabaseConfigured ? 'BACKEND CONFIGURED' : 'SETUP REQUIRED'}</label></div>
    {!supabaseConfigured && <div className="intake-config"><b>Backend connection required.</b> Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> to Vercel after creating the dedicated SecurePrint Supabase project. Enable Anonymous Sign-Ins and apply the bootstrap SQL. Never add a service-role or secret key to the browser.</div>}
    <div className="intake-grid">
      <section className="panel intake-panel">
        <div className="panel-head"><div><h2>1. Choose a document</h2><p>PDF only · Maximum 5 MB · 200 pages</p></div><LockKeyhole size={18}/></div>
        <div className="intake-drop"><CloudUpload size={27}/><strong>{file ? file.name : 'Select a PDF to inspect'}</strong><span>Files are checked locally before any upload.</span><input type="file" accept="application/pdf,.pdf" onChange={(event) => handleFile(event.target.files?.[0])}/></div>
        {error && <div className="intake-status error"><AlertCircle size={16}/>{error}</div>}
        {file && pageCount > 0 && <div className="intake-status"><CheckCircle2 size={16}/><span>PDF opened successfully · {pageCount} pages · {(file.size / 1024 / 1024).toFixed(2)} MB</span></div>}
        <div className="panel-head" style={{marginTop:24}}><div><h2>2. Document preview</h2><p>Preview is rendered by your browser.</p></div><FileText size={18}/></div>
        <div className="intake-preview">{previewUrl ? <iframe title="PDF preview" src={previewUrl}/> : <div className="intake-preview-empty"><FileText/><b>No document selected</b><span>Your PDF preview will appear here.</span></div>}</div>
        <div className="intake-fields">
          <div className="intake-field"><label>PAGE SELECTION</label><input value={pageSelection} onChange={(event) => setPageSelection(event.target.value)} disabled={!pageCount} placeholder="all or 1-3,5"/><span className="intake-help">Example: 1-3,5 selects pages 1, 2, 3 and 5.</span>{selectionError && <span className="intake-help" style={{color:'#a13f35'}}>{selectionError}</span>}</div>
          <div className="intake-field"><label>COPIES</label><input type="number" min={1} max={10} value={copies} onChange={(event) => setCopies(Math.min(10,Math.max(1,Number(event.target.value)||1)))}/><span className="intake-help">Choose between 1 and 10 copies.</span></div>
          <div className="intake-field"><label>COLOUR MODE</label><div className="intake-choice"><button className={colorMode==='mono'?'selected':''} onClick={() => setColorMode('mono')}>B&W · ₹2/page</button><button className={colorMode==='colour'?'selected':''} onClick={() => setColorMode('colour')}>Colour · ₹8/page</button></div></div>
          <div className="intake-field"><label>PRINT SIDES</label><div className="intake-choice"><button className={sides==='single'?'selected':''} onClick={() => setSides('single')}>Single-sided</button><button className={sides==='double'?'selected':''} onClick={() => setSides('double')}>Double-sided</button></div></div>
        </div>
      </section>
      <aside>
        <section className="panel intake-summary">
          <h3>3. Print summary</h3>
          <div className="intake-summary-row"><span>Document pages</span><b>{pageCount || '—'}</b></div>
          <div className="intake-summary-row"><span>Selected pages</span><b>{selectedPages.length || '—'}</b></div>
          <div className="intake-summary-row"><span>Copies</span><b>{copies}</b></div>
          <div className="intake-summary-row"><span>Colour</span><b>{colorMode === 'mono' ? 'Black & white' : 'Colour'}</b></div>
          <div className="intake-summary-row"><span>Sides</span><b>{sides === 'single' ? 'Single' : 'Double'}</b></div>
          <div className="intake-total"><span>Illustrative estimate</span><strong>₹{estimate.toFixed(2)}</strong></div>
          <button className="btn primary" disabled={!file || !selectedPages.length || !supabaseConfigured || busy || Boolean(jobId)} onClick={submit}>{busy ? 'Uploading securely…' : 'Upload & create print job'} <CloudUpload size={16}/></button>
          <p className="intake-note">Rates are illustrative and are not a live quotation. No payment is collected. The uploaded document is stored in a private bucket when backend configuration is complete.</p>
          {jobId && <div className="intake-job-success"><b><CheckCircle2 size={15} style={{display:'inline',verticalAlign:'middle',marginRight:5}}/>Private upload complete</b>Job ID: {jobId}<button className="btn outline" style={{marginTop:12,width:'100%'}} disabled={mockBusy} onClick={simulatePrint}><Printer size={15}/>Run mock printer</button>{mockStatus && <div style={{marginTop:9}}>Mock printer: <b>{mockStatus}</b></div>}<span style={{display:'block',marginTop:7}}>The printer result is simulated locally; no hardware command was sent.</span></div>}
        </section>
        <div className="tip" style={{marginTop:16}}><Activity size={17}/><div><b>Privacy boundary</b><p>Files use a user-scoped path in private storage. The app does not expose a public document URL or service-role credential.</p></div></div>
      </aside>
    </div>
    <div className="footnote"><LockKeyhole size={13}/> Browser-side PDF checks improve intake quality but are not malware scanning or server-side content validation. Deletion is not automatic until a verified cleanup worker is deployed.</div>
  </>;
}
