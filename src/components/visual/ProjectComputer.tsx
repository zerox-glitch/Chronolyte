import { useActiveArt } from './FireArtwork';
import '../../styles/project-computer.css';

/** An illustrative studio animation, deliberately separate from the lead form. */
export function ProjectComputer() {
  const { ref, active } = useActiveArt();
  return <figure className="project-computer" aria-label="Illustration of a desktop computer showing how Chronolyte can take an idea from design to launch.">
    <div className="project-computer__scene" ref={ref} data-active={active ? 'true' : 'false'} aria-hidden="true">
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
              <div className="project-computer__scene-copy project-computer__scene-copy--one"><small>01 / IMAGINE</small><strong>THE IDEA<br/><em>IS YOURS.</em></strong><p>Tell us what you want to build.</p></div>
              <div className="project-computer__scene-copy project-computer__scene-copy--two"><small>02 / CREATE</small><strong>MAKE IT<br/><em>UNFORGETTABLE.</em></strong><p>Websites, apps &amp; digital products.</p></div>
              <div className="project-computer__scene-copy project-computer__scene-copy--three"><small>03 / LAUNCH</small><strong>LET'S BRING<br/><em>IT TO LIFE.</em></strong><p>Start with a free project plan.</p></div>
              <div className="project-computer__scene-art project-computer__scene-art--one"><div className="mini-brief"><i/><i/><i/><b>✳</b></div><div className="mini-layer"/><div className="mini-layer mini-layer--last"/></div>
              <div className="project-computer__scene-art project-computer__scene-art--two"><div className="mini-browser"><i/><b>✳</b><span/><span/></div><div className="mini-phone"><i/><b>✳</b><span/></div></div>
              <div className="project-computer__scene-art project-computer__scene-art--three"><div className="mini-flow"><span>✳</span><i/><span>↗</span><i/><span>✓</span></div><div className="mini-flow-caption">DESIGN → BUILD → LAUNCH</div></div>
              <div className="project-computer__screen-bottom"><span>DESIGN / DEVELOPMENT / AI</span><b>↗</b></div>
            </div>
          </div>
          <div className="project-computer__chin"><span>✳</span></div>
        </div>
        <div className="project-computer__stand"/><div className="project-computer__foot"/>
      </div>
    </div>
    <figcaption><span>FROM IDEA TO LAUNCH</span><span>Illustrative animation / Chronolyte</span></figcaption>
  </figure>;
}
