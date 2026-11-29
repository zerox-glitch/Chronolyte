import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/work-visuals.css';

/** Product illustrations are explicitly marked as concepts; they are not client screenshots. */
export function ConceptScreen({ type = 'dashboard', compact = false }: { type?: 'dashboard' | 'store' | 'website' | 'automation'; compact?: boolean }) {
  const title = type === 'store' ? 'Storefront' : type === 'website' ? 'Website' : type === 'automation' ? 'Workflow' : 'Workspace';
  return <div className={`concept-screen concept-screen--${type} ${compact ? 'concept-screen--compact' : ''}`} aria-label={`Illustrative ${title.toLowerCase()} interface concept`} role="img">
    <div className="concept-screen__top"><span className="concept-screen__dots"><i/><i/><i/></span><span>DESIGN STUDY / {title.toUpperCase()}</span><span>✳</span></div>
    <div className="concept-screen__body">
      <div className="concept-screen__nav"><b>✳</b><i/><i/><i/><i/></div>
      <div className="concept-screen__content"><div className="concept-screen__heading"><div><small>CONCEPT INTERFACE</small><strong>{type === 'store' ? 'A better way to shop.' : type === 'website' ? 'Made for the way you work.' : type === 'automation' ? 'A clearer workflow.' : 'Everything in its place.'}</strong></div><span>↗</span></div>
        {type === 'automation' ? <div className="concept-flow"><span>Enquiry</span><i>→</i><span>Review</span><i>→</i><span>Follow-up</span></div> : <div className="concept-screen__grid"><div className="concept-screen__main"><i/><i/><i/><div className="concept-screen__chart"><span/><span/><span/><span/><span/><span/><span/></div></div><div className="concept-screen__side"><b>01 / 03</b><i/><i/><i/><span>↗</span></div></div>}
      </div>
    </div>
  </div>;
}

export function WebsiteCapture({ variant = 'home', eager = false }: { variant?: 'home' | 'services'; eager?: boolean }) {
  const name = `chronolyte-${variant}`;
  return <img className="work-capture" src={`/images/work/${name}.webp`} srcSet={`/images/work/${name}-sm.webp 640w, /images/work/${name}.webp 1280w`} sizes="(max-width: 700px) 90vw, 700px" width="1280" height="800" loading={eager ? 'eager' : 'lazy'} alt={`Screenshot of the Chronolyte ${variant} page`} />;
}

export function WorkPlate({ variant = 'home' }: { variant?: 'home' | 'services' }) {
  return <figure className="work-example"><WebsiteCapture variant={variant}/><figcaption><span>CHRONOLYTE / OUR OWN SITE</span><Link to="/portfolio">Explore the work ↗</Link></figcaption></figure>;
}

export function WorkflowVisual() {
  return <figure className="workflow-visual"><figcaption><span>FIG. 02 / WORKFLOW STUDY</span><b>Illustrative workflow · subject to scope</b></figcaption><ol><li><b>01</b><span>Enquiry received</span></li><li><b>02</b><span>AI assists reply</span></li><li><b>03</b><span>CRM handoff</span></li><li><b>04</b><span>Follow-up</span></li><li><b>05</b><span>Human review & booking</span></li></ol><ConceptScreen type="automation" compact /></figure>;
}

export function RedesignComparison() {
  const [position, setPosition] = useState(50);
  return <figure className="redesign-study"><div className="redesign-study__frame"><div className="redesign-study__after"><ConceptScreen type="website" /></div><div className="redesign-study__before" style={{ clipPath: `inset(0 ${100-position}% 0 0)` }}><div className="before-page"><div>EXAMPLE / BEFORE</div><b>A simpler starting point.</b><p>Information without a clear hierarchy.</p><span>LEARN MORE →</span></div></div><div className="redesign-study__line" style={{ left: `${position}%` }} aria-hidden="true"><span>↔</span></div></div><figcaption><span>Illustrative redesign study · not client work</span><label>Compare before and after <input type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} aria-label="Compare illustrative before and after designs" /></label></figcaption></figure>;
}

/** A real scannable link to QRWho; not presented as a product screenshot. */
export function QrWhoVisual() {
  return <div className="qrwho-visual"><div><span>PERSONAL PRODUCT / QRWHO</span><strong>QR codes,<br/><em>reimagined.</em></strong><p>A browser-based QR studio.</p><a href="https://www.qrwho.online/" target="_blank" rel="noopener noreferrer">Explore QRWho ↗</a></div><div className="qrwho-visual__code"><img src="/images/work/qrwho-link.svg" alt="QR code linking to QRWho" width="290" height="290" loading="lazy"/><small>Illustrative link QR · not a product screenshot</small></div></div>;
}

export function GuideVisual({ slug }: { slug: string }) {
  const cost = /cost|499|budget|affordable/.test(slug);
  const timeline = /48-hour|fast/.test(slug);
  const rows = cost ? [['Landing page', '$500–$2,500', '1 day'], ['Starter website', 'From $500', '3–7 days'], ['E-commerce', 'Starting at $1,500', '3–8 weeks']] : timeline ? [['Landing page', '1 day'], ['Starter website', '3–7 days'], ['Business website', '3–6 weeks']] : [['01', 'Define the goal'], ['02', 'Agree the scope'], ['03', 'Build, review, launch']];
  return <figure className="guide-visual"><figcaption>FIG. 08 / {cost ? 'PLANNING RANGES' : timeline ? 'DELIVERY GUIDE' : 'PROJECT ROADMAP'}</figcaption><div>{rows.map(row => <div key={row[0]}>{row.map((cell,index) => <span key={index}>{cell}</span>)}</div>)}</div><p>{cost || timeline ? 'Estimates depend on scope, materials and approvals. Request a written quote.' : 'An illustrative planning sequence. Scope and delivery vary by project.'}</p></figure>;
}
