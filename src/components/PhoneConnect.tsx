import { useState } from 'react';
import { CheckCircle2, LockKeyhole, QrCode, Smartphone, Wifi, ShieldCheck, FileText, ArrowRight, RefreshCw } from 'lucide-react';

export default function PhoneConnect() {
  const [paired, setPaired] = useState(false);
  const [code, setCode] = useState('482916');
  const [entered, setEntered] = useState('');
  const [fileName, setFileName] = useState('');
  const [sent, setSent] = useState(false);
  const [session, setSession] = useState(1);
  const reset = () => { setPaired(false); setEntered(''); setFileName(''); setSent(false); setSession(v => v + 1); };
  return <>
    <div className="page-heading"><div><div className="eyebrow">SECUREPRINT CONNECT · MILESTONE 2</div><h1>Connect your phone. Print privately.</h1><p>A nearby kiosk creates a temporary private Wi-Fi session so customers can send documents from their own phones.</p></div><span className="count-chip">PHONE ↔ KIOSK</span></div>
    <div className="prototype-alert"><div className="alert-icon"><Wifi size={18}/></div><div><b>Local Wi-Fi pairing concept</b><span>This is an interactive product demonstration. The QR/pairing flow is simulated; it does not create a real Wi-Fi hotspot or transfer a file between devices yet.</span></div><label>SIMULATED</label></div>
    <div className="connect-grid">
      <section className="panel connect-panel">
        <div className="connect-kiosk-head"><div className="connect-device-icon"><Wifi size={22}/></div><div><span className="eyebrow">KIOSK SCREEN</span><h2>SecurePrint · SP-KSK-001</h2><p>Private connection is ready for a new session.</p></div><span className="status online"><i/>Ready</span></div>
        <div className="connect-pair-card">
          <div className="qr-placeholder"><QrCode size={82}/><span>DEMO QR</span></div>
          <div><span className="field-label">TEMPORARY WI-FI NETWORK</span><strong className="ssid">SECUREPRINT-KSK-001</strong><span className="field-label">PAIRING CODE · EXPIRES WITH SESSION</span><strong className="pair-code">{code.match(/.{1,3}/g)?.join(' ')}</strong><p>Scan the kiosk QR code or join the displayed Wi-Fi network, then enter this code on your phone.</p></div>
        </div>
        <div className="connect-steps"><div><b>01</b><span>Connect to the kiosk's temporary Wi-Fi</span></div><div><b>02</b><span>Confirm the one-time pairing code</span></div><div><b>03</b><span>Choose a document on your phone</span></div><div><b>04</b><span>Review and confirm your print job</span></div></div>
      </section>
      <section className="panel connect-phone-panel">
        <div className="phone-title"><Smartphone size={20}/><div><span className="eyebrow">YOUR PHONE</span><h2>SecurePrint Connect</h2></div></div>
        {!paired ? <><p className="connect-muted">Enter the temporary code displayed on the kiosk to pair this phone with the nearby printer.</p><label className="field-label" htmlFor="pair-code">6-DIGIT PAIRING CODE</label><input id="pair-code" className="connect-code-input" inputMode="numeric" maxLength={6} placeholder="Enter code" value={entered} onChange={e => setEntered(e.target.value.replace(/\\D/g,'').slice(0,6))}/><button className="btn primary wide" disabled={entered.length !== 6} onClick={() => setPaired(entered === code)}>{entered.length === 6 && entered !== code ? 'Code does not match' : 'Connect to kiosk'} <ArrowRight size={15}/></button><p className="connect-foot"><LockKeyhole size={13}/> Pairing is designed to be short-lived and kiosk-specific.</p></> : <><div className="paired-banner"><CheckCircle2 size={18}/> Phone paired with SP-KSK-001</div>{!sent ? <><p className="connect-muted">Choose a PDF from this device to continue. In the real product, the file will travel over the kiosk's local Wi-Fi connection.</p><label className="field-label">SELECT DOCUMENT</label><input className="connect-file-input" type="file" accept="application/pdf,.pdf" onChange={e => setFileName(e.target.files?.[0]?.name || '')}/><div className="connect-privacy"><ShieldCheck size={17}/><span><b>Private transfer by design</b><small>Local-network transfer; no public document link or shared cloud inbox is intended.</small></span></div><button className="btn primary wide" disabled={!fileName} onClick={() => setSent(true)}>Send to kiosk <ArrowRight size={15}/></button></> : <div className="sent-state"><CheckCircle2 size={34}/><h3>Document received in demo flow</h3><b>{fileName}</b><p>Next, the kiosk would show a preview and let you choose pages, copies, colour and duplex settings before printing.</p><button className="btn outline wide" onClick={reset}><RefreshCw size={14}/> End session & reset</button></div>}</>}
      </section>
    </div>
    <div className="privacy-strip"><ShieldCheck size={19}/><div><b>Privacy principle: your phone stays in control.</b><span>The intended design uses an isolated kiosk hotspot, one-time pairing, encrypted local transfer, short-lived session tokens, and automatic session cleanup. Actual network isolation, encryption, and secure erasure must be implemented and independently tested before being claimed as live protections.</span></div></div>
    <div className="footnote"><LockKeyhole size={13}/> Demo session #{session}. The pairing code, QR graphic, Wi-Fi network and document transfer are simulated in this browser only.</div>
  </>;
}
