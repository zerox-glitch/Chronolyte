import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FireArtwork, useActiveArt } from './FireArtwork';
import '../../styles/work-visuals.css';

/** Editorial concept art, never presented as delivered client work. */
export function ConceptScreen({ type = 'dashboard', compact = false }: { type?: 'dashboard' | 'store' | 'website' | 'automation'; compact?: boolean }) {
  const content = {
    dashboard: { kicker: 'PRODUCT / CONCEPT', title: <>Big ideas.<br /><em>Built to move.</em></>, detail: 'Digital products with purpose.' },
    store: { kicker: 'COMMERCE / CONCEPT', title: <>Make every<br /><em>moment matter.</em></>, detail: 'Thoughtful experiences for customers.' },
    website: { kicker: 'WEB DESIGN / CONCEPT', title: <>Made to be<br /><em>remembered.</em></>, detail: 'A clearer, more compelling web presence.' },
    automation: { kicker: 'AUTOMATION / CONCEPT', title: <>Make room<br /><em>for more.</em></>, detail: 'Smarter flows, designed around people.' },
  }[type];
  return <div className={`concept-screen concept-screen--fire ${compact ? 'concept-screen--compact' : ''}`}>
    <FireArtwork variant={type}/>
    <div className="concept-screen__fire-top"><span>✳ CHRONOLYTE</span><span>{content.kicker}</span></div>
    <div className="concept-screen__fire-copy"><strong>{content.title}</strong><p>{content.detail}</p></div>
    <div className="concept-screen__fire-bottom"><span>AN ILLUSTRATIVE DESIGN STUDY</span><span>↗</span></div>
  </div>;
}

const heroCardMessages = [
  { kicker: 'FOR WHAT COMES NEXT', first: 'YOUR NEXT', accent: 'BIG IDEA.', detail: 'Thoughtfully designed. Built to move.' },
  { kicker: 'DESIGNED TO CONNECT', first: 'STAND OUT', accent: 'ONLINE.', detail: 'Websites made to bring your brand to life.' },
  { kicker: 'FROM IDEA TO PRODUCT', first: 'YOUR VISION.', accent: 'MADE REAL.', detail: 'Apps and SaaS built around your goals.' },
  { kicker: 'MAKE ROOM FOR MORE', first: 'SMARTER WORK', accent: 'STARTS HERE.', detail: 'Explore AI and automation for your team.' },
  { kicker: 'LET’S BUILD TOGETHER', first: 'FROM VISION', accent: 'TO LAUNCH.', detail: 'Let’s shape your next project together.' },
];
export function HomeHeroCard() {
  const { ref, active } = useActiveArt();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    if (!active || hovered) return;
    const timer = window.setInterval(() => setIndex(value => (value + 1) % heroCardMessages.length), 6000);
    return () => window.clearInterval(timer);
  }, [active, hovered]);
  const message = heroCardMessages[index];
  return <div className="hero-fire-card" ref={ref} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
    <FireArtwork variant="hero"/>
    <div className="hero-fire-card__top"><span>✳ CHRONOLYTE / DIGITAL STUDIO</span><span>DESIGN STUDY — 01</span></div>
    <span className="sr-only">From your next big idea to launch: websites, apps, SaaS and AI automation designed around your goals.</span>
    <div className="hero-fire-card__copy-window" aria-hidden="true"><AnimatePresence initial={false} mode="popLayout"><motion.div key={index} className="hero-fire-card__copy" initial={{ x: '28%', opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: '-28%', opacity: 0 }} transition={{ duration: .55, ease: 'easeInOut' }}><span>{message.kicker}</span><strong>{message.first}<br/><em>{message.accent}</em></strong><p>{message.detail}</p></motion.div></AnimatePresence></div>
    <div className="hero-fire-card__bottom"><span>DESIGN&nbsp; / &nbsp;DEVELOPMENT&nbsp; / &nbsp;AI</span><span>✳</span></div>
  </div>;
}

export function WebsiteCapture({ variant = 'home', eager = false }: { variant?: 'home' | 'services'; eager?: boolean }) {
  const name = `chronolyte-${variant}`;
  return <img className="work-capture" src={`/images/work/${name}.webp`} srcSet={`/images/work/${name}-sm.webp 640w, /images/work/${name}.webp 1280w`} sizes="(max-width: 700px) 90vw, 700px" width="1280" height="800" loading={eager ? 'eager' : 'lazy'} alt={`Screenshot of the Chronolyte ${variant} page`} />;
}

export function WorkPlate({ variant = 'home' }: { variant?: 'home' | 'services' }) {
  return <figure className="work-example"><ConceptScreen type={variant === 'services' ? 'automation' : 'website'}/><figcaption><span>ILLUSTRATIVE STUDIO DESIGN</span><Link to="/portfolio">Explore the work ↗</Link></figcaption></figure>;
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
