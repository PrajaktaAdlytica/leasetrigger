import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, FileText, MapPin, SplitHorizontal,
} from '@phosphor-icons/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource-variable/inter';
import 'lenis/dist/lenis.css';
import { ButtonLink, Closing, usePageMotion } from './SiteUI';
import { HomeProof, HomeProblem, HomeWorkflow, HomeOffers, HomeReview, HomeScenarios, HomeGovernance, HomeFeedback, HomePricing, HomeFAQ } from './Marketing';
import { Workbench } from './Workbench';
import { Icon } from './Icons';


gsap.registerPlugin(ScrollTrigger);

const story = [
  { title: 'Verify.', date: '3 SEPTEMBER 2026', label: 'Anchor A closes', detail: 'Center operations verifies Riverside Mercantile stopped trading on Sep 3.', source: 'AFC-E-0903', position: '15%' },
  { title: 'Compare.', date: '15 JUNE 2026', label: 'The signed amendment controls', detail: 'The 60-day original condition gives way to a 30-day window and a qualifying-replacement test.', source: 'AFC-L017-A02', position: '41%' },
  { title: 'Trace.', date: '3–20 OCTOBER 2026', label: 'Identify the review window', detail: 'The replacement opened Oct 21 and met the revised condition. The proposed window spans 18 calendar days.', source: 'AFC-E-1021', position: '65%' },
  { title: 'Review.', date: 'TWO CASES', label: 'Keep uncertainty visible', detail: 'Counsel can approve the proposed period while B-14 stays open for missing trading dates.', source: 'LT-001 / LT-002', position: '89%' },
];

const plates = [
  { number: '01', image: 'closed.webp', label: 'The closure', source: 'AFC-E-0903', date: '3 September 2026', description: 'Operations verifies when Riverside Mercantile stopped trading.' },
  { number: '02', image: 'plan.webp', label: 'The signed condition', source: 'AFC-L017-A02', date: '15 June 2026', description: 'The amendment defines how a replacement qualifies.' },
  { number: '03', image: 'open.webp', label: 'The verified opening', source: 'AFC-E-1021', date: '21 October 2026', description: 'The qualifying successor begins trading to the public.' },
];

export default function Home({ teamSection }) {
  const root = useRef(null);
  const lenis = useRef(null);
  const manualCompare = useRef(false);
  const comparison = useRef(null);
  const slideInput = useRef(null);
  const [split, setSplit] = useState(50);
  const [step, setStep] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  usePageMotion(root, { smooth: false });

  function showSplit(value, manual = true) {
    if (manual) manualCompare.current = true;
    comparison.current?.style.setProperty('--split', `${value}%`);
    if (slideInput.current) slideInput.current.value = String(value);
    setSplit(value);
  }

  const scrollTo = useCallback((top, immediate = false) => {
    if (lenis.current) lenis.current.scrollTo(top, { duration: 0.75, immediate });
    else window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' });
  }, []);

  function goToProgress(id, progress) {
    const trigger = ScrollTrigger.getById(id);
    if (trigger) scrollTo(trigger.start + (trigger.end - trigger.start) * progress);
  }

  function chooseStage(index) {
    setStep(index);
    goToProgress('technical', index / 4 + 0.075);
  }

  function syncReel(event) {
    if (ScrollTrigger.getById('gallery')) return;
    const reel = event.currentTarget;
    const midpoint = reel.getBoundingClientRect().left + reel.clientWidth / 2;
    const cards = Array.from(reel.querySelectorAll('.reel-plate'));
    const index = cards.reduce((nearest, card, candidate) => {
      const bounds = card.getBoundingClientRect();
      const closest = cards[nearest].getBoundingClientRect();
      return Math.abs(bounds.left + bounds.width / 2 - midpoint)
        < Math.abs(closest.left + closest.width / 2 - midpoint) ? candidate : nearest;
    }, 0);
    setGalleryIndex(index);
  }

  function choosePlate(index) {
    setGalleryIndex(index);
    goToProgress('gallery', index / (plates.length - 1) * 0.98 + 0.01);
    if (!ScrollTrigger.getById('gallery')) {
      document.getElementById(`plate-${index}`)?.scrollIntoView({ block: 'nearest', inline: 'start' });
    }
  }

  useLayoutEffect(() => {
    const conditions = gsap.matchMedia(root.current);
    conditions.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      const smooth = new Lenis({ autoRaf: false, anchors: { offset: -60 }, duration: 1.05 });
      lenis.current = smooth;
      smooth.on('scroll', ScrollTrigger.update);
      const tick = (time) => smooth.raf(time * 1000);
      gsap.ticker.add(tick);

      const model = { split: 50 };
      const hero = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { id: 'storefront', trigger: '.hero-track', start: 'top top', end: 'bottom bottom', scrub: 0.8 },
      });
      hero
        .to('.comparison', { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.32 }, 0.02)
        .to('.comparison-photos', { top: '0%', height: '100%', duration: 0.32 }, 0.02)
        .to('.hero-lead', { yPercent: -55, autoAlpha: 0, duration: 0.23 }, 0.1)
        .to('.hero-intro', { yPercent: -38, autoAlpha: 0, duration: 0.24 }, 0.12)
        .to(model, {
          split: 29,
          duration: 0.45,
          onUpdate: () => {
            if (manualCompare.current) return;
            comparison.current?.style.setProperty('--split', `${model.split}%`);
            if (slideInput.current) slideInput.current.value = String(Math.round(model.split));
          },
        }, 0.21)
        .fromTo('.hero-caption', { y: 58, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.20 }, 0.50)
        .to('.hero-caption', { y: -24, autoAlpha: 0, duration: 0.14 }, 0.86)
        .to('.comparison-photos', { scale: 1.055, duration: 1 }, 0);

      ScrollTrigger.create({
        id: 'technical', trigger: '.process-track', start: 'top top', end: 'bottom bottom',
        onUpdate: ({ progress }) => setStep(Math.min(3, Math.floor(progress * 4))),
        onLeaveBack: () => setStep(0),
      });
      gsap.fromTo('.survey-art', { scale: 1.12, x: '7%' }, {
        scale: 1, x: '-3%', ease: 'none',
        scrollTrigger: { trigger: '.process-track', start: 'top top', end: 'bottom bottom', scrub: 0.8 },
      });

      const reel = root.current.querySelector('.reel');
      const strip = root.current.querySelector('.reel-strip');
      gsap.to(strip, {
        x: () => -(strip.scrollWidth - reel.clientWidth),
        ease: 'none',
        scrollTrigger: {
          id: 'gallery', trigger: '.gallery-track', start: 'top top', end: 'bottom bottom',
          scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: ({ progress }) => setGalleryIndex(Math.round(progress * (plates.length - 1))),
        },
      });

      root.current.querySelectorAll('[data-enter]').forEach((item) => {
        const direction = item.dataset.enter;
        const offset = direction === 'left' ? { x: -42 } : direction === 'right' ? { x: 42 } : { y: 44 };
        gsap.from(item, {
          ...offset, opacity: 0, duration: 0.72, ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 90%', once: true },
        });
      });

      return () => {
        gsap.ticker.remove(tick);
        smooth.destroy();
        lenis.current = null;
      };
    });
    return () => conditions.revert();
  }, []);

  return (
    <main ref={root} className="home-story" id="main">
        <section className="hero-track" aria-labelledby="hero-heading">
          <div className="hero-sticky">
            <div className="comparison" ref={comparison}>
              <div className="comparison-photos">
                <img className="facade closed" src="/media/closed.webp" alt="Fictional Anchor A storefront after closure on September 3" fetchPriority="high" />
                <img className="facade reopened" src="/media/open.webp" alt="The same fictional Anchor A storefront with a qualifying replacement open on October 21" fetchPriority="high" />
              </div>
              <div className="divider" aria-hidden="true"><span><SplitHorizontal size={21} weight="bold" /></span></div>
              <span className="plate-tag tag-closed">3 SEP · ANCHOR CLOSED</span>
              <span className="plate-tag tag-open">21 OCT · REPLACEMENT OPEN</span>
              <input className="comparison-slider" ref={slideInput} type="range" min="0" max="100" step="1" defaultValue="50" aria-label="Compare September closure with October opening" onInput={(event) => showSplit(Number(event.currentTarget.value))} />
            </div>
            <div className="hero-intro">
              <div className="hero-meta"><span><MapPin size={15} weight="fill" /> Alder Ferry Commons <span className="hero-sector">· Retail lease review</span></span><span className="demo-label">Demo · Simulated data</span></div>
              <h1 id="hero-heading"><span className="line"><span>Same storefront.</span></span>{' '}<span className="line"><span>Two verified dates.</span></span></h1>
              <div className="hero-lead">
                <p>Show which lease obligations a verified occupancy change may trigger.</p>
                <ButtonLink href="/demo" label="Explore the walkthrough" surface="homepage-hero" />
              </div>
            </div>
            <div className="hero-caption" aria-hidden="true"><span>ONE OCCUPANCY CHANGE</span><strong>What do the leases say?</strong></div>
            <div className="hero-dock">
              <div className="date-controls" aria-label="Storefront dates">
                <button type="button" aria-pressed={split === 100} onClick={() => showSplit(100)}><Icon name="pin" size={15} />Sep 3 closure</button>
                <button type="button" aria-pressed={split === 50} onClick={() => showSplit(50)}><Icon name="compare" size={15} />Compare</button>
                <button type="button" aria-pressed={split === 0} onClick={() => showSplit(0)}><Icon name="open" size={15} />Oct 21 opening</button>
              </div>
              <a className="continue-link" href="#process">Follow the change <ArrowDown size={17} weight="bold" /></a>
            </div>
          </div>
        </section>

        <HomeProof />
        <HomeProblem />
        <HomeWorkflow />
        <section id="process" className="process-track" aria-label="Inside the review window">
          <div className="process-sticky">
            <div className="process-top mono"><span>Co-tenancy impact</span><span>Inside the review window</span><span>Demo · Simulated data</span></div>
            <div className="survey-plot">
              <div className="survey-art">
                <img src="/media/plan.webp" alt="Technical site plan of the fictional shopping center" loading="lazy" />
                <span className={`survey-marker mono ${step === 3 ? 'gap-marker' : ''}`} aria-hidden="true">
                  {['Anchor A · Closure', 'Anchor A · Signed condition', '18 calendar days', 'B-14 · Dates missing'][step]}
                </span>
              </div>
            </div>
            <div className="stage-body">
              <div className="stage-info" data-stage={step} key={step}>
                <div className="mono stage-date">{story[step].date}</div>
                <h2>{story[step].title}</h2>
                <h3>{story[step].label}</h3>
                <p>{story[step].detail}</p>
                <span className="source-code mono"><FileText size={15} /> {story[step].source}</span>
              </div>
              <div className="survey-caption"><span className="mono">Alder Ferry Commons</span><span className="mono">Property plan</span></div>
            </div>
            <div className="date-track" aria-hidden="true"><span>SEP 3</span><i style={{ '--position': story[step].position }} /><strong>OCT 3–20</strong><span>OCT 21</span></div>
            <div className="process-steps" aria-label="Review stages">
              {story.map((item, index) => <button key={item.title} aria-current={index === step ? 'step' : undefined} type="button" onClick={() => chooseStage(index)}><span className="mono">0{index + 1}</span><Icon name={['pin', 'compare', 'impact', 'shield'][index]} size={16} />{item.title.slice(0, -1)}</button>)}
            </div>
          </div>
        </section>

        <HomeOffers />
        <section id="evidence" className="gallery-track" aria-labelledby="evidence-title">
          <div className="gallery-sticky">
            <div className="gallery-header">
              <div><span className="mono kicker">Three source records</span><h2 id="evidence-title">The evidence behind it.</h2></div>
              <div className="gallery-controls" aria-label="Browse source records">
                <button type="button" className="small-button" aria-label="Previous evidence item" onClick={() => choosePlate(Math.max(0, galleryIndex - 1))} disabled={galleryIndex === 0}><ArrowLeft size={19} /></button>
                <span className="mono">0{galleryIndex + 1} / 03</span>
                <button type="button" className="small-button" aria-label="Next evidence item" onClick={() => choosePlate(Math.min(2, galleryIndex + 1))} disabled={galleryIndex === 2}><ArrowRight size={19} /></button>
              </div>
            </div>
            <div className="reel" onScroll={syncReel}>
              <div className="reel-strip">
                {plates.map((plate, index) => <article className={`reel-plate plate-${index}`} id={`plate-${index}`} key={plate.number}>
                  {index === 1 ? <div className="amendment-plate">
                    <div className="amendment-sheet">
                      <div className="mono"><FileText size={18} /> Signed amendment · AFC-L017-A02</div>
                      <strong>30 days.</strong>
                      <p>Count consecutive calendar days from the first day of closure. A qualifying replacement trades to the public in at least 40,000 square feet of Anchor A.</p>
                      <span className="mono">Fictional excerpt · §2, p. 2</span>
                    </div>
                  </div> : <img src={`/media/${plate.image}`} alt="" loading="lazy" />}
                  <div className="reel-caption"><div className="mono"><span>{plate.source}</span><span>{plate.date}</span></div><h3>{plate.label}</h3><p>{plate.description}</p></div>
                </article>)}
              </div>
            </div>
          </div>
        </section>

        <Workbench />
        <HomeReview />
        <HomeScenarios scrollTo={scrollTo} />
        <HomeGovernance />
        <HomeFeedback />
        <HomePricing />
        <HomeFAQ />
        <Closing />
      {teamSection}
    </main>
  );
}
