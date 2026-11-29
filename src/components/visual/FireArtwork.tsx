import { useEffect, useId, useRef, useState } from 'react';
import { useMotionPaused } from '../editorial/MotionPreferences';
import '../../styles/fire-artwork.css';

/** Animate only while the visual is on screen, its tab is visible, and motion is enabled. */
function useActiveArt() {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useMotionPaused();
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') setVisible(true);
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 });
    observer?.observe(element);
    const handleVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => { observer?.disconnect(); document.removeEventListener('visibilitychange', handleVisibility); };
  }, []);
  return { ref, active: visible && tabVisible && !paused };
}

/** A drawn light study, not a client project, graph, or representation of a real interface. */
export function FireArtwork({ variant = 'signal', className = '' }: { variant?: string; className?: string }) {
  const { ref, active } = useActiveArt();
  const id = useId().replace(/:/g, '');
  return <div ref={ref} className={`fire-art fire-art--${variant} ${className}`} data-active={active ? 'true' : 'false'} aria-hidden="true">
    <svg viewBox="0 0 600 430" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <radialGradient id={`fire-glow-${id}`}><stop stopColor="#ffce8a" stopOpacity=".92"/><stop offset=".2" stopColor="#ff5b23" stopOpacity=".72"/><stop offset=".62" stopColor="#e5380a" stopOpacity=".19"/><stop offset="1" stopColor="#fc4610" stopOpacity="0"/></radialGradient>
        <linearGradient id={`fire-line-${id}`} x1="0" x2="1" y1="1" y2="0"><stop stopColor="#bd2409" stopOpacity="0"/><stop offset=".28" stopColor="#ff5c24"/><stop offset=".55" stopColor="#ffdfa0"/><stop offset=".8" stopColor="#ff6c2d"/><stop offset="1" stopColor="#b62409" stopOpacity="0"/></linearGradient>
        <filter id={`fire-blur-${id}`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="18"/></filter>
      </defs>
      <g className="fire-art__halo"><ellipse cx="310" cy="225" rx="190" ry="168" fill={`url(#fire-glow-${id})`} filter={`url(#fire-blur-${id})`}/></g>
      <g className="fire-art__orbit" fill="none" stroke={`url(#fire-line-${id})`}>
        <ellipse cx="302" cy="217" rx="205" ry="73" transform="rotate(-25 302 217)" strokeWidth="1" opacity=".65"/>
        <ellipse cx="302" cy="217" rx="170" ry="113" transform="rotate(28 302 217)" strokeWidth="1" opacity=".45"/>
        <circle cx="302" cy="217" r="152" strokeDasharray="2 10" opacity=".55"/>
      </g>
      <g className="fire-art__threads" fill="none" stroke={`url(#fire-line-${id})`} strokeLinecap="round">
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${25+i*9} ${326+i*2} C ${130+i*4} ${320-i*8}, ${175+i*4} ${80+i*6}, ${300+i*2} ${185+i*3} S ${450+i*2} ${300-i*9}, ${580-i*4} ${70+i*7}`} strokeWidth={i === 5 ? 2.4 : .85 + (i % 3)*.35} opacity={.32 + (i % 4)*.16} />)}
      </g>
      <g className="fire-art__sparks" fill="#ffb36c">{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={100 + (i*83)%390} cy={72 + (i*67)%280} r={i % 4 === 0 ? 2 : 1} opacity={.35 + (i%3)*.2} />)}</g>
      <circle cx="302" cy="217" r="6" fill="#fff3d4" className="fire-art__core" />
    </svg>
  </div>;
}

export function FirePlate({ kind = 'signal' }: { kind?: string }) {
  const serial = ({ turbine: '01', helix: '02', gyroscope: '03', signal: '04', globe: '05', register: '06', folio: '07' } as Record<string, string>)[kind] || '01';
  return <figure className="fire-plate"><div className="fire-plate__field"><div className="fire-plate__meta"><span>STUDIO STUDIES / CL—{serial}</span><span>||||| ||| |||||</span></div><FireArtwork variant={kind}/><span className="fire-plate__cross fire-plate__cross--a">+</span><span className="fire-plate__cross fire-plate__cross--b">+</span></div><figcaption><b>FIG. {serial}</b><span>/</span> ENERGY IN MOTION <i /></figcaption></figure>;
}

export function GuideFireCover({ title }: { title: string }) {
  const variants = ['signal', 'store', 'website', 'automation', 'folio'];
  const index = Array.from(title).reduce((sum, char) => sum + char.charCodeAt(0), 0) % variants.length;
  return <div className="guide-fire-cover" role="img" aria-label={`Fiery light illustration for ${title}`}><FireArtwork variant={variants[index]}/></div>;
}
