import { BrandMark } from '../editorial/Brand';
import { useActiveArt } from './FireArtwork';
import '../../styles/project-computer.css';

/** An illustrated workstation; the live project form beside it remains independent. */
export function ProjectComputer() {
  const { ref, active } = useActiveArt();
  return (
    <figure className="project-computer">
      <div className="project-computer__scene" ref={ref} data-active={active ? 'true' : 'false'} aria-hidden="true">
        <div className="project-computer__glow" />
        <div className="project-computer__orbit project-computer__orbit--one" />
        <div className="project-computer__orbit project-computer__orbit--two" />
        <span className="project-computer__spark project-computer__spark--one">✳</span>
        <span className="project-computer__spark project-computer__spark--two">✦</span>

        <div className="project-computer__machine">
          <div className="project-computer__case">
            <div className="project-computer__camera" />
            <div className="project-computer__screen">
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
            <div className="project-computer__chin"><span>✳</span></div>
          </div>
          <div className="project-computer__stand"/><div className="project-computer__foot"/>
        </div>

        <div className="project-computer__tower"><div className="project-computer__tower-face"><span className="project-computer__tower-power"/><span className="project-computer__tower-slot"/><span className="project-computer__tower-vents"/><span className="project-computer__tower-brand">✳</span></div></div>
        <div className="project-computer__keyboard"><div className="project-computer__keys"/><div className="project-computer__spacebar"/></div>
        <div className="project-computer__mouse"><span/></div>
        <div className="project-computer__surface" />
      </div>
      <figcaption><span>FROM IDEA TO LAUNCH</span><span>Illustrative animation / Chronolyte</span></figcaption>
      <span className="sr-only">An illustrated computer scrolls through ideas, design and launch, with an animated Chronolyte opening between sequences.</span>
    </figure>
  );
}
