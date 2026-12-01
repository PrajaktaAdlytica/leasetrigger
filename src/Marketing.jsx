import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileText, MapPin, ShieldCheck } from '@phosphor-icons/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ButtonLink, Closing, FAQ, PageHero, ProductCards, Section, TermsFigure, Visual, productUrl } from './SiteUI';
import { demo, demoLabel, faq, pilot, products, scenarios } from './content';
import { track } from './site-analytics';
import { Icon } from './Icons';

const comparePilot = { href: '/resources/evaluation-scorecard', label: 'View the scorecard' };
const sampleAction = { href: '/sample-record.json', label: 'Download example record', download: true };

export function HomeProof() {
  const items = [
    ['A verified event.', 'AFC-E-0903', '3 Sep · Anchor A closes', MapPin, 'blue'],
    ['The signed clause.', 'AFC-L017-A02', '15 Jun · Current signed amendment', FileText, 'rose'],
    ['A reviewable decision.', 'LT-001', 'Oct 3–20 · Proposed review period', ShieldCheck, 'matcha'],
  ];
  return <section className="proof-band tone-paper"><div className="proof-grid">{items.map(([title, code, info, Icon, tone], index) => <article className={`proof-item tone-${tone}`} key={code} data-reveal={index === 1 ? 'down' : index > 0 ? 'right' : 'left'}><Icon size={27} weight="duotone" aria-hidden /><span className="mono">{code}</span><h2>{title}</h2><p>{info}</p></article>)}</div>
    <a className="text-button" href="/resources/annotated-case">Inspect the annotated example <ArrowRight size={16} aria-hidden /></a></section>;
}

export function HomeProblem() {
  return <Section kicker="The lease review problem" title="One store closes. The leases read differently." text="Some leases depend on a named anchor. Others use an occupancy threshold. An amendment can change the condition or the review period. The asset team needs to know which signed version governs and when the operating change actually took effect." tone="blue"
    visual={<div className="problem-visual"><img src="/media/closed.webp" alt="Illustrative closed anchor storefront at Alder Ferry Commons" loading="lazy" data-drift /><div className="problem-cards">
      <div data-reveal="up"><span className="mono">LT-001 · Named anchor</span><strong>Which replacement qualifies?</strong></div><div data-reveal="right"><span className="mono">LT-002 · Occupancy threshold</span><strong>Was B-14 open to trade?</strong></div>
    </div></div>} />;
}

export function HomeWorkflow() {
  const steps = [
    ['Document AI', 'Extract proposed terms', 'Signed lease and amendment', FileText, 'rose'],
    ['Lease administration', 'Check the signed version', 'Source section, date and page', Check, 'paper'],
    ['Property operations', 'Verify the operating event', 'Closure or public opening', MapPin, 'blue'],
    ['Authorized reviewer', 'Review the affected period', 'Decision and open questions', ShieldCheck, 'matcha'],
  ];
  return <Section kicker="How it works" title="From operating event to clause review." text="Document AI proposes terms and cites the source text. Lease administration reviews the extracted condition. The property team confirms operating dates. LeaseTrigger surfaces leases and periods for an asset manager or counsel to review." tone="paper">
    <ol className="workflow-art">{steps.map(([role, title, evidence, Icon, tone], index) => <li className={`tone-${tone}`} key={role} data-reveal={['left', 'down', 'up', 'right'][index]}><Icon size={29} weight="duotone" aria-hidden /><span className="mono">{role}</span><strong>{title}</strong><small>{evidence}</small>{index < steps.length - 1 && <ArrowRight className="workflow-arrow" size={19} weight="bold" aria-hidden />}</li>)}</ol>
  </Section>;
}

export function HomeOffers() {
  return <Section kicker="The platform" title="Choose the part of the review your team needs." text="Four products connect a verified event, the signed lease and the reviewer’s decision." tone="paper"><ProductCards /></Section>;
}

export function HomeReview() {
  return <Section kicker="Human review" title="Give the reviewer the source and the next action." text="Lease analysts prepare the case. Center operations confirms dates. Authorized asset managers and counsel approve interpretation and can leave an item open when evidence is incomplete." visual={<Visual type="record" />} tone="dark" reverse action={{ href: '/products/lease-review-record', label: 'See the review record' }} />;
}

const scenarioMotion = '(min-width: 600px) and (min-height: 740px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function scenarioStops(rail, max = rail.scrollWidth - rail.clientWidth) {
  const first = rail.firstElementChild.offsetLeft;
  return Array.from(rail.children, (card) => Math.min(max, card.offsetLeft - first));
}

export function ScenarioGallery({ scrollTo }) {
  const rail = useRef(null);
  const progressBar = useRef(null);
  const scrollStory = useRef(null);
  const [index, setIndex] = useState(0);

  useLayoutEffect(() => {
    if (!scrollTo) return;
    const element = rail.current;
    const chapter = element.closest('.scenario-story');
    const header = document.querySelector('.site-topbar');
    const media = gsap.matchMedia(chapter);
    media.add(scenarioMotion, () => {
      let distance = 0;
      let travel = 0;
      let headerHeight = 0;
      chapter.dataset.scrollStory = '';
      const measure = () => {
        headerHeight = header?.offsetHeight ?? 0;
        distance = element.scrollWidth - element.clientWidth;
        travel = Math.max(540, distance * 0.78);
        chapter.style.setProperty('--scenario-top', `${headerHeight}px`);
        chapter.style.setProperty('--scenario-travel', `${travel}px`);
      };
      measure();
      const trigger = ScrollTrigger.create({
        trigger: chapter,
        start: () => `top ${headerHeight}px`,
        end: () => `+=${travel}`,
        onRefreshInit: measure,
        onRefresh: ({ progress }) => { element.scrollLeft = distance * progress; },
        onUpdate: ({ progress }) => { element.scrollLeft = distance * progress; },
      });
      scrollStory.current = trigger;
      return () => {
        scrollStory.current = null;
        delete chapter.dataset.scrollStory;
        chapter.style.removeProperty('--scenario-top');
        chapter.style.removeProperty('--scenario-travel');
      };
    });
    return () => media.revert();
  }, [scrollTo]);

  function select(next, immediate = false) {
    const element = rail.current;
    const max = element.scrollWidth - element.clientWidth;
    const left = scenarioStops(element, max)[Math.min(Math.max(next, 0), scenarios.length - 1)];
    const trigger = scrollStory.current;
    if (trigger && max > 0) {
      scrollTo(trigger.start + (trigger.end - trigger.start) * left / max, immediate);
    } else {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      element.scrollTo({ left, behavior });
    }
  }
  function syncRail(event) {
    const element = event.currentTarget;
    const max = element.scrollWidth - element.clientWidth;
    if (max <= 0) return;
    const left = Math.max(0, Math.min(max, element.scrollLeft));
    const stops = scenarioStops(element, max);
    setIndex(stops.reduce((nearest, stop, candidate) => Math.abs(stop - left) < Math.abs(stops[nearest] - left) ? candidate : nearest, 0));
    progressBar.current.style.setProperty('--scenario-progress', left / max);
  }

  function stepWithKey(event) {
    if (event.target !== event.currentTarget) return;
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: scenarios.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
  }

  function keepFocusedCardInView(event) {
    if (!scrollStory.current || !event.target.matches('a:focus-visible')) return;
    const card = event.target.closest('article');
    const next = Array.prototype.indexOf.call(rail.current.children, card);
    if (next >= 0 && next !== index) select(next, true);
  }

  return <div className="scenarios">
    <div className="scenario-controls"><span><span className="scenario-scroll-cue">Scroll to explore</span><span className="scenario-manual-cue">Explore four review scenarios</span></span><div aria-label="Scenario controls" role="group">
      <button type="button" className="small-button" aria-label="Previous scenario" onClick={() => index > 0 && select(index - 1)} aria-disabled={index === 0}><ArrowLeft size={19} aria-hidden /></button>
      <span className="mono" aria-label={`Scenario ${index + 1} of ${scenarios.length}`}>{index + 1} / {scenarios.length}</span>
      <button type="button" className="small-button" aria-label="Next scenario" onClick={() => index < scenarios.length - 1 && select(index + 1)} aria-disabled={index === scenarios.length - 1}><ArrowRight size={19} aria-hidden /></button>
    </div></div>
    <div className="scenario-rail" ref={rail} onScroll={syncRail} onKeyDown={stepWithKey} onFocusCapture={keepFocusedCardInView} tabIndex={0} role="region" aria-label="Review scenarios" data-lenis-prevent-horizontal>
      {scenarios.map((scenario, i) => <article key={scenario.id} id={scenario.id} data-active={i === index || undefined}>
        <img src={`/media/${scenario.image}`} alt="" loading="lazy" /><div><span className="mono">{scenario.evidence} · {demoLabel}</span><h3><Icon name={["pin", "open", "impact", "shield"][i]} weight="duotone" size={22} />{scenario.title}</h3><p>{scenario.detail}</p><a href={scenario.id === 'handoff' || scenario.id === 'threshold' ? '/demo#case-2' : '/demo#replay'} className="text-button">Open the example <ArrowRight size={15} aria-hidden /></a></div>
      </article>)}
    </div><div className="scenario-progress" ref={progressBar} aria-hidden="true"><span /></div>
  </div>;
}

export function HomeScenarios({ scrollTo }) {
  return <div id="home-use-cases" className="scenario-story tone-blue">
    <Section kicker="Use cases" title="Start with the change that needs a decision." tone="blue" action={{ href: '/use-cases', label: 'Explore use cases' }}><ScenarioGallery scrollTo={scrollTo} /></Section>
  </div>;
}
export function HomeGovernance() {
  return <Section kicker="Evidence and governance" title="Start with the records your team already trusts." text="Bring approved lease exports, signed amendments and verified operating records. Agree who owns data access and who can interpret the clauses before the replay." tone="matcha" visual={<Visual type="lineage" />} action={{ href: '/governance', label: 'See evidence and governance' }} />;
}
export function HomeFeedback() {
  return <Section kicker="Walkthrough feedback" title="What would your reviewer ask for next?" text="Tell us which source, approval step or exception you would need before using this record in your own workflow." tone="rose" reverse visual={<Visual type="gap" compact />} action={{ href: '/feedback', label: 'Give walkthrough feedback' }} />;
}
export function PricingCards() {
  return <div className="pricing-grid">
    <article className="pricing-card tone-matcha" data-reveal="left"><span className="mono">First paid engagement</span><h3><Icon name="pilot" size={25} weight="duotone" />Paid Co-Tenancy Impact evaluation</h3><strong data-cinematic="left">Quoted by scope</strong><p>One portfolio, proposed 20-event replay, baseline comparison and joint review.</p><ButtonLink href="/pilot" label="Request a scoped quote" surface="pricing" /></article>
    <article className="pricing-card tone-blue" data-reveal="right"><span className="mono">Annual pricing hypothesis</span><h3><Icon name="pricing" size={25} weight="duotone" />Proposed landlord license</h3><strong data-cinematic="right">60 000 CZK<small> / year</small></strong><p>Actual quote based on centers, active leases, module coverage and implementation scope.</p><ButtonLink href="/pilot" label="Discuss annual scope" secondary surface="pricing" /></article>
  </div>;
}
export function HomePricing() {
  return <Section kicker="Pricing and pilot" title="Replay 20 events from one retail portfolio." text="Compare affected obligations, unsupported flags and review time with your current process." tone="paper" action={comparePilot}><PricingCards /></Section>;
}
export function HomeFAQ() { return <FAQ items={faq} />; }

export function ProductPage({ product }) {
  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track('offer_view', { module: product.slug, surface: 'product' });
  }, [product.slug]);
  const nextProduct = products.find((entry) => entry.slug === product.next);
  return <>
    <PageHero eyebrow={product.name} title={product.title} blurb={product.blurb} tone={product.tone} motion={product.motion}
      actions={[product.cta, product.type === 'impact' ? pilot : { href: '/platform', label: 'View the platform' }]}
      visual={<Visual type={product.type} image={product.image} />} />
    {product.sections.map(([title, text, type, tone], i) => <Section key={title} title={title} text={text} tone={tone} reverse={i % 2 === 1} visual={<Visual type={type} />} action={i === 2 ? product.type === 'record' ? { href: '/governance', label: 'Review evidence and governance' } : { href: productUrl(nextProduct), label: 'Explore ' + nextProduct.name } : undefined} />)}
    <FAQ items={product.faq} title={`${product.name} FAQ`} />
    <Closing title={product.type === 'impact' ? 'Scope a paid replay.' : 'Follow the case through the platform.'} copy="Open the fictional workbench or compare the workflow with your portfolio’s current process." />
  </>;
}

export function PlatformPage() {
  return <>
    <PageHero eyebrow="Platform" title="Four products for one co-tenancy review." blurb="Follow a verified change from the property log to the signed lease and the decision record. Each product owns a step, with a source and a responsible role." tone="blue" actions={[{ href: '/products/co-tenancy-impact', label: 'Explore Co-Tenancy Impact' }, demo]} visual={<Visual type="lineage" />} />
    <HomeOffers />
    <Section kicker={demoLabel} title="Follow one connected case." text="Lease Terms identifies the signed condition. Occupancy Feed supplies verified operating dates. Co-Tenancy Impact proposes the period. Lease Review Record carries the decision and unresolved questions forward." visual={<Visual type="timeline" />} tone="matcha" action={{ href: '/resources/annotated-case', label: 'Open the annotated case' }} />
    <Closing title="Start with Co-Tenancy Impact." copy="Use the paid replay to compare a representative portfolio against the workflow your team uses today." />
  </>;
}

export function UseCasesPage() {
  return <>
    <PageHero eyebrow="Use cases" title="The next decision after a store closes or opens." blurb="Choose the scenario that matches your property and see which evidence your team needs." tone="rose" actions={[{ href: '#scenarios', label: 'Choose a scenario' }, demo]} visual={<Visual type="photo" image="closed.webp" />} />
    <Section id="scenarios" title="Review the scenarios." tone="paper"><ScenarioGallery /></Section>
    <Section title="Who uses LeaseTrigger?" text="Asset management owns portfolio review. Lease administration maintains signed versions. Operations verifies dates, and authorized reviewers adjudicate implications. Providers and advisers can use the annotated case to introduce the comparison." visual={<Visual type="reviewers" />} tone="matcha" action={{ href: '/resources/annotated-case', label: 'Read the annotated example' }} />
    <Closing />
  </>;
}

export function PricingPage() {
  return <>
    <PageHero eyebrow="Pricing" title="A scoped replay before an annual commitment." blurb="Start with Co-Tenancy Impact. We’ll define the portfolio, evidence, scoring and review roles before quoting the paid evaluation." tone="paper" />
    <div className="pricing-page-grid"><PricingCards /></div>
    <Section title="Agree the scope before starting." text="Name a budget owner, signatory, data owner and reviewer. Agree baseline, scoring and adverse-outcome gates in the signed evaluation scope." tone="blue" visual={<Visual type="score" />} action={comparePilot} />
    <FAQ title="Pricing and evaluation FAQ" items={[['Who signs?', 'Confirm the person who can sign the proposed scope and the owner of the renewal decision.'], ['How long does the replay take?', 'Set the schedule after agreeing the sample, access and reviewer availability.'], ['What if data isn’t ready?', 'Use the intake to explain your status and discuss approved routes for obtaining representative records.']]} />
    <Closing />
  </>;
}

export function AnnotatedPage() {
  return <>
    <PageHero eyebrow="Annotated case" title="What changed when the signed amendment took effect?" blurb="Follow the closure, revised condition and verified replacement opening alongside the reviewer’s decision." tone="rose" actions={[sampleAction, pilot]} visual={<TermsFigure image="terms.webp" both />} />
    <Section kicker="Verified operating dates" title="One closure and one qualifying replacement." text="Riverside Mercantile stopped operating September 3. Juniper House Market opened to public trading October 21 and met the revised size and use requirements." visual={<Visual type="timeline" />} tone="paper" reverse />
    <Section kicker="LT-001" title="Review October 3–20." text="Simulated counsel Mara Rowe approved the illustrated review period based on the operative signed amendment and independently verified operating dates." visual={<Visual type="record" />} tone="matcha" />
    <Section kicker="LT-002" title="The other case stays open." text="B-14’s trading dates remain unverified. Center operations owns the factual follow-up and counsel reviews the implications." visual={<Visual type="gap" />} tone="blue" reverse action={{ href: '/demo#case-2', label: 'Inspect the open case' }} />
    <Closing title="Compare with a past case." />
  </>;
}

export function AboutPage() {
  return <>
    <PageHero eyebrow="About LeaseTrigger" title="Built around a real retail property decision." blurb="LeaseTrigger is exploring how retail landlords can interpret occupancy changes against signed co-tenancy terms with evidence their teams can review." tone="blue" actions={[{ href: '/contact', label: 'Talk to us about a replay' }]} visual={<Visual type="photo" image="aerial.webp" />} />
    <Section title="Give the asset team evidence they can inspect." text="We’re building for retail asset management directors, lease analysts and lease administration teams. Authorized reviewers stay responsible for interpretation." tone="matcha" visual={<Visual type="reviewers" />} action={{ href: '/platform', label: 'Explore the platform' }} />
    <Section title="Test the workflow with a historical replay." text="The paid evaluation compares the proposed product with the buyer’s current process using signed versions, verified dates and a named reviewer." tone="paper" reverse visual={<Visual type="score" />} action={comparePilot} />
    <Closing />
  </>;
}
