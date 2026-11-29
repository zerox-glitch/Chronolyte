import { useEffect, useId, useRef, useState } from 'react';
import { useMotionPaused } from '../editorial/MotionPreferences';
import '../../styles/fire-artwork.css';

/** Animate only while the visual is on screen, its tab is visible, and motion is enabled. */
export function useActiveArt() {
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
      {variant === 'hero' ? <>
        <g className="fire-art__orbit" fill="none" stroke={`url(#fire-line-${id})`}>
          <ellipse cx="302" cy="217" rx="205" ry="73" transform="rotate(-25 302 217)" strokeWidth="1" opacity=".65"/>
          <ellipse cx="302" cy="217" rx="170" ry="113" transform="rotate(28 302 217)" strokeWidth="1" opacity=".45"/>
          <circle cx="302" cy="217" r="152" strokeDasharray="2 10" opacity=".55"/>
        </g>
        <g className="fire-art__threads" fill="none" stroke={`url(#fire-line-${id})`} strokeLinecap="round">
          {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${25+i*9} ${326+i*2} C ${130+i*4} ${320-i*8}, ${175+i*4} ${80+i*6}, ${300+i*2} ${185+i*3} S ${450+i*2} ${300-i*9}, ${580-i*4} ${70+i*7}`} strokeWidth={i === 5 ? 2.4 : .85 + (i % 3)*.35} opacity={.32 + (i % 4)*.16} />)}
        </g>
      </> : variant === 'folio' ? <g className="fire-art__panels" fill="none" stroke={`url(#fire-line-${id})`} strokeWidth="1.7">
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${125+i*12} ${270-i*6} L ${220+i*8} ${78+i*9} L ${330+i*5} ${150+i*9} L ${450+i*5} ${90+i*8} L ${500-i*8} ${280+i*5} L ${345-i*3} ${350-i*5} Z`} opacity={.3+i*.07}/>)}
      </g> : variant === 'signal' ? <g className="fire-art__rings" fill="none" stroke={`url(#fire-line-${id})`} strokeLinecap="round">
        {Array.from({length: 17},(_,i)=><path key={i} d={`M 0 ${140+i*11} C 130 ${50+i*10}, 175 ${360-i*10}, 310 ${210+i*2} S 460 ${95+i*5}, 600 ${165+i*8}`} strokeWidth={i%4===0?2:1} opacity={.3+(i%5)*.13}/>)}
      </g> : variant === 'turbine' ? <g className="fire-art__bloom" fill="none" stroke={`url(#fire-line-${id})`}>
        {Array.from({length: 22},(_,i)=><path key={i} d="M300 216 Q345 112 456 105 Q396 182 305 222" transform={`rotate(${i*360/22} 300 216)`} strokeWidth="1.4" opacity={.35+(i%5)*.1}/>)}
        <circle cx="300" cy="216" r="105" strokeDasharray="3 8"/>
      </g> : variant === 'helix' ? <g className="fire-art__rings" fill="none" stroke={`url(#fire-line-${id})`}>
        {Array.from({length: 19},(_,i)=><path key={i} d={`M ${64+i*5} ${105+i*10} C 180 ${90+i*12}, 200 ${380-i*10}, 310 ${210+i*3} S 465 ${60+i*10}, 550 ${130+i*9}`} strokeWidth={i%3===0?2:1} opacity={.32+(i%5)*.11}/>)}
      </g> : variant === 'website' ? <g className="fire-art__panels" fill="none" stroke={`url(#fire-line-${id})`}>
        {Array.from({length: 8}, (_, i) => <rect key={i} x={150+i*13} y={54+i*12} width={280} height={260} rx="3" transform={`rotate(${(i-3)*4} 300 210)`} strokeWidth="1.4" opacity={.25+i*.075}/>)}
        <path d="M116 302 L225 194 L328 245 L482 93 M116 302 L225 324 L328 245 L482 286" strokeWidth="2" opacity=".75"/>
      </g> : variant === 'store' ? <g className="fire-art__bloom" fill="none" stroke={`url(#fire-line-${id})`}>
        {Array.from({length: 16}, (_, i) => <ellipse key={i} cx="300" cy="215" rx={55+i*5.5} ry={140-i*3} transform={`rotate(${i*23} 300 215)`} strokeWidth={i%4===0 ? 2 : 1} opacity={.25+(i%5)*.13}/>)}
        <circle cx="300" cy="215" r="52" strokeDasharray="3 7" />
      </g> : variant === 'automation' ? <g className="fire-art__network" fill="none" stroke={`url(#fire-line-${id})`} strokeWidth="1.5">
        <path d="M80 220H190L265 116H385L500 80 M190 220L265 305H390L520 345 M190 220H360L450 190H555 M265 116L360 220L390 305" strokeWidth="2"/>
        {[['80','220'],['190','220'],['265','116'],['265','305'],['360','220'],['385','116'],['390','305'],['450','190'],['500','80'],['520','345']].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===1||i===4 ? 13 : 7} fill="#e44e1b" fillOpacity=".4"/><circle cx={x} cy={y} r="3" fill="#ffe2a9" stroke="none"/></g>)}
        <path className="fire-art__pulse" d="M80 220H190L265 116H385L500 80" stroke="#fff0c9" strokeWidth="3" strokeDasharray="12 340"/>
      </g> : ['globe', 'gyroscope', 'dashboard'].includes(variant) ? <g className="fire-art__sphere" fill="none" stroke={`url(#fire-line-${id})`}>
        <circle cx="300" cy="215" r="140" strokeWidth="2"/>
        {[-90,-55,0,55,90].map(n => <ellipse key={n} cx="300" cy={215+n} rx={Math.sqrt(140*140-n*n)} ry="20" strokeWidth="1" opacity=".7"/>)}
        {[35,70,110].map(n => <ellipse key={n} cx="300" cy="215" rx={n} ry="140" strokeWidth="1" opacity=".7"/>)}
        <ellipse cx="300" cy="215" rx="210" ry="52" transform="rotate(-27 300 215)" strokeWidth="2"/>
      </g> : <g className="fire-art__rings" fill="none" stroke={`url(#fire-line-${id})`}>
        {Array.from({length: 15},(_,i)=><path key={i} d={`M ${60+i*8} ${115+i*14} C 180 ${55+i*6}, 280 ${350-i*9}, 380 ${130+i*8} S 510 ${130+i*9}, 575 ${110+i*13}`} strokeWidth={i%3===0 ? 2 : 1} opacity={.3+(i%5)*.12}/>)}
      </g>}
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
