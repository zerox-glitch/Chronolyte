import { useEffect, useState } from 'react';
import { BrandMark } from '../editorial/Brand';
import { useActiveArt } from './FireArtwork';
import '../../styles/project-computer.css';

/** An illustrated workstation; the live project form beside it remains independent. */
export function ProjectComputer() {
  const { ref, active } = useActiveArt();
  const [sceneWidth, setSceneWidth] = useState(0);
  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const measure = () => setSceneWidth(scene.clientWidth);
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(scene);
    window.addEventListener('resize', measure);
    return () => { observer?.disconnect(); window.removeEventListener('resize', measure); };
  }, [ref]);
  // Project the live HTML display onto the angled monitor in the illustration.
  const screenWidth = sceneWidth * (645 / 1536);
  const perspective = screenWidth ? `matrix3d(1.2645, 0.0843, 0, ${0.2645 / screenWidth}, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)` : undefined;
  return (
    <figure className="project-computer">
      <div className="project-computer__scene" ref={ref} data-active={active ? 'true' : 'false'} aria-hidden="true">
        <div className="project-computer__backlight" />
        <svg className="project-computer__side-energy" viewBox="0 0 1000 667" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <g className="project-computer__energy-flow"><path d="M 3 130 C 80 160 20 221 88 267 M 0 386 C 65 370 49 446 107 470 M 903 126 C 970 156 939 197 1000 225 M 921 415 C 969 397 965 466 1000 492"/><path d="M 8 204 C 60 225 25 290 73 321 M 939 266 C 987 295 956 340 1000 365"/></g>
          <g className="project-computer__energy-sparks"><circle cx="42" cy="190" r="4"/><circle cx="66" cy="300" r="3"/><circle cx="53" cy="428" r="4"/><circle cx="966" cy="181" r="4"/><circle cx="977" cy="330" r="3"/><circle cx="958" cy="450" r="4"/></g>
        </svg>
        <picture className="project-computer__art">
          <source srcSet="/images/work/workstation-render-sm.webp 640w, /images/work/workstation-render.webp 1200w" sizes="(max-width: 700px) 92vw, 470px" type="image/webp" />
          <img src="/images/work/workstation-render.webp" width="1200" height="800" alt="" loading="lazy" />
        </picture>
        <div className="project-computer__ambient" />
        <div className="project-computer__screen" style={{ transform: perspective, opacity: sceneWidth ? 1 : 0 }}>
              <div className="project-computer__browser"><span><i/><i/><i/></span><b>CHRONOLYTE / STUDIO</b><span>✳</span></div>
              <div className="project-computer__screen-body">
                <div className="project-computer__light" />
                <div className="project-computer__copy-window">
                  <div className="project-computer__copy-track">
                    <div className="project-computer__chapter"><small>01 / IMAGINE</small><strong>YOUR IDEA.<br/><em>OUR EXPERTISE.</em></strong><p>Tell us what you want to build.<br/>We’ll help shape the plan.</p></div>
                    <div className="project-computer__chapter"><small>02 / CREATE</small><strong>MADE TO<br/><em>BE REMEMBERED.</em></strong><p>Websites and apps with purpose.<br/>Designed around your goals.</p></div>
                    <div className="project-computer__chapter"><small>03 / LAUNCH</small><strong>LET’S BRING<br/><em>IT TO LIFE.</em></strong><p>From design to development.<br/>Start with a free project plan.</p></div>
                  </div>
                </div>
                <div className="project-computer__scene-art project-computer__scene-art--one"><div className="mini-brief"><i/><i/><i/><b>✳</b></div><div className="mini-layer"/><div className="mini-layer mini-layer--last"/></div>
                <div className="project-computer__scene-art project-computer__scene-art--two"><div className="mini-browser"><i/><b>✳</b><span/><span/></div><div className="mini-phone"><i/><b>✳</b><span/></div></div>
                <div className="project-computer__scene-art project-computer__scene-art--three"><div className="mini-flow"><span>✳</span><i/><span>↗</span><i/><span>✓</span></div><div className="mini-flow-caption">DESIGN → BUILD → LAUNCH</div></div>
                <div className="project-computer__screen-bottom"><span>DESIGN / DEVELOPMENT / AI</span><b>↗</b></div>
              </div>
              <div className="project-computer__intro">
                <i className="project-computer__intro-ring"/><i className="project-computer__intro-ring project-computer__intro-ring--outer"/>
                <span className="project-computer__intro-beam" />
                <div className="project-computer__intro-brand"><BrandMark/><strong>CHRONOLYTE</strong><small>TIME <b>✳</b> LIGHT</small></div>
                <span className="project-computer__intro-progress" />
              </div>
            </div>
        <div className="project-computer__fan-lights">
          <span className="project-computer__fan project-computer__fan--rear" />
          <span className="project-computer__fan project-computer__fan--top" />
          <span className="project-computer__fan project-computer__fan--middle" />
          <span className="project-computer__fan project-computer__fan--bottom" />
        </div>
      </div>
      <figcaption><span>FROM IDEA TO LAUNCH</span><span>Illustrative concept / Chronolyte</span></figcaption>
      <span className="sr-only">An illustrative gaming workstation scrolls through ideas, design and launch, with an animated Chronolyte opening between sequences.</span>
    </figure>
  );
}
