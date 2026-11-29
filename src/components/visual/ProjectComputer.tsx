import { useEffect, useState } from 'react';
import { BrandMark } from '../editorial/Brand';
import { useActiveArt } from './FireArtwork';
import '../../styles/project-computer.css';

type Chapter = { label: string; first: string; accent: string; line1: string; line2: string };
const pageChapters: Record<string, Chapter[]> = {
  '/services': [
    { label: '01 / YOUR VISION', first: 'BIG IDEAS.', accent: 'REAL SOLUTIONS.', line1: 'A website, app or automation.', line2: 'Let’s find your best next step.' },
    { label: '02 / OUR CRAFT', first: 'DESIGNED FOR', accent: 'YOUR GOALS.', line1: 'Thoughtful design meets development.', line2: 'Built around your business.' },
    { label: '03 / GET STARTED', first: 'READY TO', accent: 'BUILD?', line1: 'Tell us what you have in mind.', line2: 'We’ll help shape the scope.' },
  ],
  '/portfolio': [
    { label: '01 / EXPLORE', first: 'IDEAS MADE', accent: 'VISIBLE.', line1: 'Explore our work and concepts.', line2: 'Imagine what yours could become.' },
    { label: '02 / CREATE', first: 'YOUR VISION.', accent: 'YOUR BRAND.', line1: 'Every project starts differently.', line2: 'Let’s make yours unmistakable.' },
    { label: '03 / NEXT', first: 'LET’S BUILD', accent: 'YOUR IDEA.', line1: 'Bring your goals to the table.', line2: 'We’ll explore the possibilities.' },
  ],
  '/pricing': [
    { label: '01 / PLAN', first: 'KNOW YOUR', accent: 'NEXT STEP.', line1: 'Explore options for your project.', line2: 'Start with the essentials.' },
    { label: '02 / SCOPE', first: 'BUILT AROUND', accent: 'YOUR BUDGET.', line1: 'Every project has its own needs.', line2: 'Let’s define the right scope.' },
    { label: '03 / QUOTE', first: 'CLARITY', accent: 'BEFORE COMMITMENT.', line1: 'Share what you want to build.', line2: 'Request a tailored quote.' },
  ],
  '/about': [
    { label: '01 / MEET US', first: 'GOOD IDEAS', accent: 'DESERVE CARE.', line1: 'We bring design and development.', line2: 'Together, around your vision.' },
    { label: '02 / OUR APPROACH', first: 'PEOPLE FIRST.', accent: 'PURPOSE ALWAYS.', line1: 'Real conversations, clear plans.', line2: 'Work shaped by your goals.' },
    { label: '03 / TOGETHER', first: 'LET’S MAKE', accent: 'IT MATTER.', line1: 'Your next chapter starts here.', line2: 'Tell us about your idea.' },
  ],
  '/contact': [
    { label: '01 / SAY HELLO', first: 'HAVE AN IDEA?', accent: 'LET’S TALK.', line1: 'Share your goals and questions.', line2: 'We’re ready to listen.' },
    { label: '02 / PLAN', first: 'FROM IDEA', accent: 'TO DIRECTION.', line1: 'We’ll explore what you need.', line2: 'And help clarify your next step.' },
    { label: '03 / BEGIN', first: 'YOUR PROJECT.', accent: 'OUR FOCUS.', line1: 'Start with a conversation.', line2: 'Tell us what you want to build.' },
  ],
  '/blog': [
    { label: '01 / DISCOVER', first: 'BETTER IDEAS', accent: 'START HERE.', line1: 'Explore practical digital guides.', line2: 'Find inspiration for your next move.' },
    { label: '02 / LEARN', first: 'BIG QUESTIONS.', accent: 'CLEARER ANSWERS.', line1: 'From websites to automation.', line2: 'Make informed decisions.' },
    { label: '03 / CREATE', first: 'READY TO', accent: 'BUILD?', line1: 'Turn what you’ve learned into action.', line2: 'Let’s talk about your project.' },
  ],
};
const serviceChapters: Record<string, Chapter[]> = {
  '/website-design': [
    { label: '01 / FIRST IMPRESSIONS', first: 'YOUR BRAND.', accent: 'UNFORGETTABLE.', line1: 'A website made for your business.', line2: 'Designed to invite action.' },
    { label: '02 / EXPERIENCE', first: 'DESIGN WITH', accent: 'PURPOSE.', line1: 'Clear, responsive experiences.', line2: 'Made for the people you serve.' },
    { label: '03 / LAUNCH', first: 'READY TO', accent: 'STAND OUT?', line1: 'Bring your website idea to life.', line2: 'Let’s plan your next move.' },
  ],
  '/affordable-web-design': [
    { label: '01 / START SMART', first: 'START SMALL.', accent: 'THINK BIG.', line1: 'Focus on what matters most.', line2: 'Build a strong foundation.' },
    { label: '02 / PLAN', first: 'YOUR GOALS.', accent: 'YOUR SCOPE.', line1: 'Prioritize the essentials first.', line2: 'Leave room to grow later.' },
    { label: '03 / NEXT', first: 'MAKE YOUR', accent: 'IDEA REAL.', line1: 'Tell us what you need.', line2: 'Let’s find a practical starting point.' },
  ],
  '/website-redesign': [
    { label: '01 / RETHINK', first: 'A FRESH', accent: 'FIRST IMPRESSION.', line1: 'Give your website new purpose.', line2: 'Keep what works; improve the rest.' },
    { label: '02 / REFINE', first: 'CLEARER.', accent: 'MORE COMPELLING.', line1: 'A better experience on every screen.', line2: 'Built around your visitors.' },
    { label: '03 / REIMAGINE', first: 'YOUR NEXT', accent: 'CHAPTER.', line1: 'Let’s explore your existing site.', line2: 'And plan what comes next.' },
  ],
  '/ai-automation': [
    { label: '01 / SIMPLIFY', first: 'LESS REPETITION.', accent: 'MORE FOCUS.', line1: 'Explore smarter ways to work.', line2: 'Start with your daily workflow.' },
    { label: '02 / CONNECT', first: 'YOUR TOOLS.', accent: 'WORKING TOGETHER.', line1: 'Build workflows around your team.', line2: 'Keep people in control.' },
    { label: '03 / EXPLORE', first: 'MAKE ROOM', accent: 'FOR MORE.', line1: 'Tell us what slows you down.', line2: 'Let’s explore the possibilities.' },
  ],
  '/custom-software': [
    { label: '01 / IMAGINE', first: 'YOUR IDEA.', accent: 'A REAL PRODUCT.', line1: 'From a focused MVP to software.', line2: 'Start with the problem you solve.' },
    { label: '02 / BUILD', first: 'BUILT FOR', accent: 'YOUR USERS.', line1: 'Prioritize the features that matter.', line2: 'Create a purposeful experience.' },
    { label: '03 / LAUNCH', first: 'LET’S MAKE', accent: 'IT REAL.', line1: 'Bring us your product vision.', line2: 'We’ll help shape the next step.' },
  ],
};
const additionalChapters: Record<string, Chapter[]> = {
  '/faq': [
    { label:'01 / EXPLORE', first:'GOOD QUESTIONS.', accent:'CLEAR ANSWERS.', line1:'Find the details that matter.', line2:'Plan your project with confidence.' },
    { label:'02 / UNDERSTAND', first:'NO GUESSWORK.', accent:'JUST CLARITY.', line1:'Explore how we work together.', line2:'From scope to launch.' },
    { label:'03 / ASK', first:'STILL CURIOUS?', accent:'LET’S TALK.', line1:'Every project is different.', line2:'Bring us your questions.' },
  ],
  '/industries': [
    { label:'01 / YOUR WORLD', first:'YOUR INDUSTRY.', accent:'YOUR VISION.', line1:'Every business has unique goals.', line2:'Your digital presence should too.' },
    { label:'02 / DESIGN', first:'MADE FOR', accent:'YOUR AUDIENCE.', line1:'Thoughtful digital experiences.', line2:'Shaped around the people you serve.' },
    { label:'03 / BEGIN', first:'LET’S BUILD', accent:'WHAT’S NEXT.', line1:'Tell us about your business.', line2:'We’ll explore the right approach.' },
  ],
  '/locations': [
    { label:'01 / CONNECT', first:'YOUR BUSINESS.', accent:'BEYOND BORDERS.', line1:'Digital projects, wherever you are.', line2:'Built around your goals.' },
    { label:'02 / COLLABORATE', first:'LOCAL VISION.', accent:'REMOTE TEAM.', line1:'Bring your ideas to the table.', line2:'We’ll work together from anywhere.' },
    { label:'03 / BEGIN', first:'LET’S MAKE', accent:'YOUR MOVE.', line1:'Tell us where you want to go.', line2:'Start a project conversation.' },
  ],
  '/international-web-development': [
    { label:'01 / CONNECT', first:'BIG IDEAS.', accent:'NO BORDERS.', line1:'Collaborate remotely with our team.', line2:'Build for your audience anywhere.' },
    { label:'02 / CREATE', first:'YOUR VISION.', accent:'WORLD READY.', line1:'Thoughtful digital experiences.', line2:'Designed around your goals.' },
    { label:'03 / BEGIN', first:'WHEREVER', accent:'YOU ARE.', line1:'Let’s talk about your project.', line2:'Start with a clear plan.' },
  ],
  '/fiverr-upwork-alternative': [
    { label:'01 / CHOOSE', first:'MORE THAN', accent:'A QUICK TASK.', line1:'Bring your full project vision.', line2:'Let’s discuss what it needs.' },
    { label:'02 / PLAN', first:'DIRECT TALK.', accent:'CLEAR SCOPE.', line1:'Explore your priorities together.', line2:'Get a project-specific quote.' },
    { label:'03 / BUILD', first:'YOUR IDEA.', accent:'ONE CLEAR PLAN.', line1:'From first conversation to launch.', line2:'Let’s take the next step.' },
  ],
};
const defaultChapters: Chapter[] = [
  { label: '01 / IMAGINE', first: 'YOUR IDEA.', accent: 'OUR EXPERTISE.', line1: 'Tell us what you want to build.', line2: 'We’ll help shape the plan.' },
  { label: '02 / CREATE', first: 'MADE TO', accent: 'BE REMEMBERED.', line1: 'Websites and apps with purpose.', line2: 'Designed around your goals.' },
  { label: '03 / LAUNCH', first: 'LET’S BRING', accent: 'IT TO LIFE.', line1: 'From design to development.', line2: 'Start with a free project plan.' },
];

/** An illustrated workstation; the live project form beside it remains independent. */
export function ProjectComputer({ page }: { page?: string } = {}) {
  const chapters = (page && (pageChapters[page] || serviceChapters[page] || additionalChapters[page] || (page.startsWith('/blog') ? pageChapters['/blog'] : undefined))) || defaultChapters;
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
        <div className="project-computer__matrix" aria-hidden="true">
          {['left', 'right'].map(side => <div key={side} className={`project-computer__matrix-side project-computer__matrix-side--${side}`}>
            {Array.from({ length: 4 }, (_, i) => <span key={i} style={{ left: `${i * 25}%`, animationDelay: `${-i * 1.15}s` }}>01 ✳ 10 01 11 ✳ 00 10 01 ✳ 11 00 10 ✳ 01 11</span>)}
          </div>)}
        </div>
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
                    {chapters.map(chapter => <div className="project-computer__chapter" key={chapter.label}><small>{chapter.label}</small><strong>{chapter.first}<br/><em>{chapter.accent}</em></strong><p>{chapter.line1}<br/>{chapter.line2}</p></div>)}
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
        <div className="project-computer__peripheral-lights"><i className="project-computer__keyboard-light"/><i className="project-computer__mouse-light"/></div>
        <div className="project-computer__fan-lights">
          <span className="project-computer__fan project-computer__fan--rear" />
          <span className="project-computer__fan project-computer__fan--top" />
          <span className="project-computer__fan project-computer__fan--middle" />
          <span className="project-computer__fan project-computer__fan--bottom" />
        </div>
      </div>
      <figcaption><span>FROM IDEA TO LAUNCH</span><span>Illustrative concept / Chronolyte</span></figcaption>
      <span className="sr-only">An illustrative gaming workstation displays rotating project messages and an animated Chronolyte opening.</span>
    </figure>
  );
}
