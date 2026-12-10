import { CompanyDetails } from './Company';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CaretDown, Check, FileText, List, MapPin, ShieldCheck, X } from '@phosphor-icons/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { demoLabel, products, resources, demo, pilot, scoreRows } from './content';
import { track } from './site-analytics';
import { Icon } from './Icons';

gsap.registerPlugin(ScrollTrigger);
export const productUrl = (product) => '/products/' + product.slug;
const find = (slug) => products.find((product) => product.slug === slug);
const offerOrder = ['co-tenancy-impact', 'lease-terms', 'occupancy-feed', 'lease-review-record'].map(find);

export function Brand({ reverse = false }) {
  const variant = reverse ? 'reverse' : 'primary';
  return <span className="mark brand-wordmark"><img src={`/brand/plumb-${variant}.svg`} width="1276" height="310" alt="LeaseTrigger" /></span>;
}

export function ButtonLink({ href, label, secondary = false, download, className = '', surface = 'site', icon }) {
  return <a className={`button ${secondary ? 'outline' : 'solid'} ${className}`} href={href} download={download || undefined} onClick={href === '/pilot' ? () => track('pilot_cta_click', { surface }) : undefined}><Icon name={download ? 'download' : icon} route={href} className="button-leading" /><span>{label}</span><ArrowRight className="button-direction" size={16} weight="bold" aria-hidden /></a>;
}

export function ActionButton({ children, icon, secondary = false, type = 'button', ...props }) {
  return <button {...props} type={type} className={`button ${secondary ? 'outline' : 'solid'}`}>
    <Icon name={icon} className="button-leading" /><span>{children}</span>
  </button>;
}

function Menu({ label, items, lead }) {
  const ref = useRef(null);
  useEffect(() => {
    const close = (event) => {
      if (event.type === 'keydown' && event.key === 'Escape' && ref.current.open) {
        event.preventDefault();
        ref.current.open = false;
        ref.current.querySelector('summary').focus();
      }
      if (event.type === 'pointerdown' && !ref.current.contains(event.target)) ref.current.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);
  return <details ref={ref} className="site-menu"><summary><Icon group={label} className="nav-icon" />{label}<CaretDown className="disclosure-caret" size={13} weight="bold" aria-hidden /></summary>
    <div className={`menu-panel ${lead ? 'menu-featured' : ''}`}>
      <div>{items.map(({ href, label: name, detail }) => <a href={href} key={href}><Icon route={href} className="nav-icon" size={20} /><strong>{name}</strong>{detail && <span>{detail}</span>}</a>)}</div>
      {lead && <aside><span className="mono">DEMO · SIMULATED DATA</span><strong>One closure.<br />Two leases to review.</strong><a href="/demo"><Icon name="play" /> Open the walkthrough <ArrowUpRight size={15} aria-hidden /></a></aside>}
    </div>
  </details>;
}

export function SiteHeader() {
  const [expanded, setExpanded] = useState(false);
  const platformLinks = [
    { href: '/platform', label: 'Platform overview', detail: 'Four products for one evidence trail.' },
    ...products.map((product) => ({ href: productUrl(product), label: product.name, detail: { terms: 'Signed conditions and amendments', feed: 'Verified operating dates', impact: 'Affected leases and periods', record: 'Decisions and supporting evidence' }[product.type] })),
  ];
  useEffect(() => {
    function close(event) {
      if (event.key === 'Escape' && !event.defaultPrevented) setExpanded(false);
    }
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);
  return <><a className="skip" href="#main">Skip to content</a>
    <header className="topbar site-topbar">
      <a href="/" aria-label="LeaseTrigger home"><Brand /></a>
      <button type="button" className="menu-toggle small-button" aria-controls="site-navigation" aria-expanded={expanded} aria-label={expanded ? 'Close navigation' : 'Open navigation'} onClick={() => setExpanded(!expanded)}>{expanded ? <X size={23} /> : <List size={23} />}</button>
      <nav className={`navigation ${expanded ? 'is-open' : ''}`} id="site-navigation" aria-label="Main navigation">
        <Menu label="Platform" items={platformLinks} lead /><a href="/use-cases"><Icon route="/use-cases" className="nav-icon" />Use cases</a><a href="/pricing"><Icon route="/pricing" className="nav-icon" />Pricing</a><Menu label="Resources" items={resources} /><a href="/demo" className="nav-demo"><Icon name="play" className="nav-icon" />Demo</a><a href="/sign-in"><Icon route="/sign-in" className="nav-icon" />Sign in</a>
      </nav>
      <ButtonLink {...pilot} className="header-cta" surface="navigation" />
    </header></>;
}

export function SiteFooter() {
  const footer = useRef(null);
  usePageMotion(footer, { smooth: false });
  const groups = [
    ['Platform', [{ label: 'Platform overview', href: '/platform' }, ...products.map((product) => ({ label: product.name, href: productUrl(product) }))]],
    ['Evaluate', [{ label: 'Fictional walkthrough', href: '/demo' }, { label: 'Simulated buyer account', href: '/demo/buyer' }, { label: 'Use cases', href: '/use-cases' }, { label: 'Pricing', href: '/pricing' }, pilot]],
    ['Resources', [{ href: '/news', label: 'News' }, ...resources]],
    ['Company', [{ label: 'About', href: '/about' }, { label: 'Team', href: '/team/' }, { label: 'Contact', href: '/contact' }, { label: 'Sign in', href: '/sign-in' }, { label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }]],
  ];
  return <footer ref={footer} className="site-footer">
    <div className="footer-main"><div className="footer-brand" data-cinematic="left"><a href="/" aria-label="LeaseTrigger home"><Brand reverse /></a><p>LeaseTrigger helps retail landlords review the lease implications of verified occupancy changes.</p><span>Concept preview · Fictional records</span><CompanyDetails /></div>
      {groups.map(([group, links], index) => <nav key={group} aria-label={group} data-cinematic={index % 2 ? 'right' : 'left'}><h2><Icon group={group} size={19} />{group}</h2>{links.map(({ href, label }) => <a href={href} key={href} onClick={href === '/pilot' ? () => track('pilot_cta_click', { surface: 'footer' }) : undefined}><Icon route={href} size={16} />{label}</a>)}</nav>)}</div>
    <div className="footer-bottom"><span>© 2026 LeaseTrigger</span><a href="#main"><Icon name="up" /> Back to top</a></div>
  </footer>;
}

export function usePageMotion(ref, { smooth = true } = {}) {
  useLayoutEffect(() => {
    const motion = gsap.matchMedia(ref.current);
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const scope = ref.current;
      const desktop = window.matchMedia('(min-width: 801px)').matches;
      const scroll = desktop && smooth ? new Lenis({ autoRaf: false, anchors: { offset: -70 }, duration: 1.05 }) : null;
      const tick = (time) => scroll?.raf(time * 1000);
      if (scroll) {
        scroll.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
      }
      const directions = { left: { x: -38 }, right: { x: 38 }, up: { y: 34 }, down: { y: -26 }, unfold: { scale: 0.955, y: 22 } };
      for (const element of scope.querySelectorAll('[data-reveal]')) {
        gsap.from(element, { ...directions[element.dataset.reveal], opacity: 0, duration: desktop ? 0.72 : 0.4, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 93%', once: true } });
      }
      for (const element of scope.querySelectorAll('[data-cinematic]')) {
        const side = element.dataset.cinematic === 'left' ? -1 : 1;
        const direction = desktop ? 34 : 15;
        const duration = desktop ? 0.64 : 0.42;
        const createEntrance = (from) => gsap.fromTo(element, {
          x: direction * from, opacity: 0.38,
        }, {
          x: 0, opacity: 1, ease: 'power3.out', duration, paused: true, immediateRender: false,
          clearProps: 'transform,opacity',
        });
        const forward = createEntrance(side);
        const backward = createEntrance(-side);
        const reveal = (animation, previous) => {
          if (element.contains(document.activeElement)) return;
          previous.pause();
          animation.restart();
        };
        ScrollTrigger.create({
          trigger: element,
          start: 'top 89%',
          end: 'bottom 12%',
          onEnter: () => reveal(forward, backward),
          onEnterBack: () => reveal(backward, forward),
        });
      }
      const heroVisuals = [
        ['.motion-align', '.document-shell', { x: '-13%', rotation: -4, transformOrigin: '40% 90%' }],
        ['.motion-survey', '.feed-figure > img', { scale: 1.22, yPercent: -6, transformOrigin: '67% 50%' }],
        ['.motion-focus', '.case-figure-body', { clipPath: 'inset(0% 55% 0% 0%)' }],
        ['.motion-folio', '.record-sheet', { y: 50, rotation: 4, transformOrigin: 'right bottom' }],
      ];
      for (const [ancestor, item, start] of heroVisuals) {
        const hero = scope.querySelector(ancestor);
        const element = hero?.querySelector(item);
        if (!desktop || !element) continue;
        gsap.from(element, { ...start, duration: 1.15, ease: 'power3.out',
          scrollTrigger: { trigger: hero, start: 'top 88%', once: true },
        });
      }
      const impact = scope.querySelector('.motion-focus .case-figure-body');
      if (impact && desktop) {
        gsap.from(impact, { backgroundColor: '#f7f3e9', duration: 0.7, delay: 0.25,
          scrollTrigger: { trigger: impact, start: 'top 90%', once: true },
        });
      }
      for (const element of scope.querySelectorAll('[data-drift]')) {
        if (!desktop) continue;
        gsap.fromTo(element, { scale: 1.08, yPercent: -4 }, { scale: 1.02, yPercent: 3, ease: 'none', scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.7 } });
      }
      return () => {
        if (!scroll) return;
        gsap.ticker.remove(tick);
        scroll.destroy();
      };
    });
    return () => motion.revert();
  }, [ref, smooth]);
}

export function PageHero({ eyebrow, title, blurb, tone = 'paper', actions = [], visual, children, motion = 'up' }) {
  return <section className={`page-hero tone-${tone} ${visual ? '' : 'hero-simple'}`}>
    <div className="page-hero-content"><span className="mono kicker" data-reveal="down">{eyebrow}</span><h1 data-reveal="up">{title}</h1>
      {blurb && <p data-reveal="up">{blurb}</p>}
      {!!actions.length && <div className="action-row" data-reveal="up">{actions.map((action, index) => <ButtonLink {...action} secondary={index > 0} key={action.href} surface={eyebrow} />)}</div>}
      {children}
    </div>
    {visual && <div className={`hero-art motion-${motion}`} data-reveal={motion === 'focus' ? 'unfold' : 'right'}>{visual}</div>}
  </section>;
}

export function Section({ id, kicker, title, text, tone = 'paper', visual, action, reverse = false, children }) {
  return <section id={id} className={`band tone-${tone} ${visual ? 'band-split' : ''} ${reverse ? 'band-reverse' : ''}`}>
    <div className="band-content" data-reveal={reverse ? 'right' : 'left'}>{kicker && <span className="mono kicker">{kicker}</span>}<h2 data-cinematic={reverse ? 'right' : 'left'}>{title}</h2>{text && <p>{text}</p>}{action && <ButtonLink {...action} secondary />}</div>
    {visual && <div className="band-art" data-reveal={reverse ? 'left' : 'right'}>{visual}</div>}
    {children && <div className="band-extra">{children}</div>}
  </section>;
}

const terms = [
  { label: 'Original signed lease', id: 'AFC-L017 · §12.4, p. 19', date: '18 March 2022', window: '60 days', condition: 'Named anchor · Riverside Mercantile' },
  { label: 'Signed amendment', id: 'AFC-L017-A02 · §2, p. 2', date: '15 June 2026', window: '30 days', condition: 'Qualifying replacement · 40,000 sq ft minimum' },
];

export function TermsFigure({ image, compact = false, both = false }) {
  const [active, setActive] = useState(1);
  const content = terms[active];
  return <div className={`terms-figure evidence-figure ${compact ? 'figure-compact' : ''}`}>
    {image && <img className="figure-back" src={`/media/${image}`} alt="" />}
    <div className="document-shell">
      {!compact && !both && <div className="figure-tabs" aria-label="Lease versions">{terms.map((term, index) => <button type="button" key={term.label} aria-pressed={index === active} onClick={() => setActive(index)}><Icon name={index ? "compare" : "document"} size={15} />{term.label}</button>)}</div>}
      {both ? <div className="version-columns">{terms.map((term) => <div key={term.id}><span className="mono">{term.id}</span><strong>{term.window}</strong><span>{term.condition}</span></div>)}</div>
        : <div className="document-pane artifact-enter" key={active}><span className="mono">{content.id}</span><strong>{content.window}</strong><p>{content.condition}</p><small>{content.date} · {active === 1 ? 'Current signed condition' : 'Superseded in this case'}</small></div>}
      <span className="demo-label">{demoLabel}</span>
    </div>
  </div>;
}

const eventList = [
  ['3 September 2026', 'Anchor A closes', 'AFC-E-0903', 'Center operations confirmed the closure.'],
  ['21 October 2026', 'Replacement opens', 'AFC-E-1021', 'Public trading verified in 48,000 sq ft.'],
  ['14 October 2026', 'B-14 · Needs verification', 'AFC-E-1014', 'Conflicting trading-date entries. Owner: center operations.'],
];

export function FeedFigure({ image = 'plan.webp', compact = false, selected, onSelect }) {
  const [internal, setInternal] = useState(0);
  const active = selected ?? internal;
  const select = onSelect ?? setInternal;
  return <div className={`feed-figure evidence-figure ${compact ? 'figure-compact' : ''} ${image === 'plan.webp' ? 'feed-plan' : ''}`}>
    <img src={`/media/${image}`} alt={image === 'plan.webp' ? 'Illustrated unit plan of Alder Ferry Commons' : 'Aerial view of the fictional retail shopping center'} />
    <span className="demo-label">{demoLabel}</span>
    {!compact && <div className="map-controls" aria-label="Select a property event">{eventList.map((event, index) => <button key={event[2]} className={`map-pin map-pin-${index}`} type="button" aria-label={event[1]} aria-pressed={active === index} onClick={() => select(index)}><MapPin size={19} weight="fill" aria-hidden /></button>)}</div>}
    <div className="feed-readout artifact-enter" key={active}><span className="mono">{eventList[active][0]} · {eventList[active][2]}</span><strong>{eventList[active][1]}</strong>{!compact && <small>{eventList[active][3]}</small>}</div>
  </div>;
}

export function CaseFigure({ compact = false, focus = 0 }) {
  const [active, setActive] = useState(focus);
  return <div className={`case-figure evidence-figure ${compact ? 'figure-compact' : ''}`}>
    <div className="artifact-top"><span>Alder Ferry Commons</span><span className="demo-label">{demoLabel}</span></div>
    {!compact && <div className="figure-tabs" aria-label="Inspect example case"><button type="button" aria-pressed={active === 0} onClick={() => setActive(0)}><Icon name="calendar" size={15} />LT-001 · Review period</button><button type="button" aria-pressed={active === 1} onClick={() => setActive(1)}><Icon name="warning" size={15} />LT-002 · Missing dates</button></div>}
    <div className={`case-figure-body ${active ? 'is-gap' : ''}`}><div className="case-figure-content artifact-enter" key={active}>
      <span className="mono">{active ? 'AFC-R-101 · 75% THRESHOLD' : 'AFC-L017-A02 · SIGNED AMENDMENT'}</span>
      <strong>{active ? '71% confirmed' : 'Oct 3–20'}</strong>
      <p>{active ? 'B-14 needs verified trading dates.' : 'The suggested review period is 18 calendar days.'}</p>
      {!compact && <a href={active ? '/demo#case-2' : '/demo#amendment'}>Inspect source and decision <ArrowRight size={15} aria-hidden /></a>}
    </div></div>
    {compact && <div className="case-mini-row"><span>LT-002</span><strong>Open · Evidence missing</strong></div>}
  </div>;
}

export function RecordFigure({ image, compact = false }) {
  const [expanded, setExpanded] = useState(false);
  return <div className={`record-figure evidence-figure ${compact ? 'figure-compact' : ''}`}>
    {image && <img className="figure-back" src={`/media/${image}`} alt="Archival review folio with cream dividers and an olive cover" />}
    <div className="record-sheet">
      <div className="artifact-top"><FileText size={20} aria-hidden /><span className="demo-label">{demoLabel}</span></div>
      <strong>Lease Review Record</strong>
      <div className="record-line"><Check size={18} weight="bold" aria-hidden /><span>LT-001<br /><b>Review period approved</b></span></div>
      <div className="record-line record-open"><span>LT-002<br /><b>Open · B-14 trading dates missing</b></span></div>
      {!compact && <><button className="text-button" type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide decision history' : 'Show decision history'} <CaretDown size={14} /></button>{expanded && <p className="artifact-enter">Nov 18, 2026 · Simulated landlord counsel approved the Oct 3–20 period and kept LT-002 open.</p>}</>}
    </div>
  </div>;
}

const timelines = [
  ['Sep 3', 'Anchor closes', 'AFC-E-0903'],
  ['Oct 3', 'Review begins', 'AFC-L017-A02'],
  ['Oct 20', 'Review ends', '18 calendar days'],
  ['Oct 21', 'Replacement opens', 'AFC-E-1021'],
];

export function Visual({ type, image, compact = false }) {
  switch (type) {
    case 'terms': return <TermsFigure image={image} compact={compact} />;
    case 'versions': return <TermsFigure compact={compact} both />;
    case 'feed': return <FeedFigure image={image} compact={compact} />;
    case 'map': return <FeedFigure image="plan.webp" compact={compact} />;
    case 'impact': return <CaseFigure compact={compact} />;
    case 'gap': return <CaseFigure compact={compact} focus={1} />;
    case 'record': return <RecordFigure image={image} compact={compact} />;
    case 'timeline': return <div className="timeline-visual evidence-figure"><span className="demo-label">{demoLabel}</span><ol>{timelines.map(([date, event, evidence]) => <li key={date}><b>{date}</b><strong>{event}</strong><small>{evidence}</small></li>)}</ol></div>;
    case 'score': return <div className="mini-score evidence-figure"><strong>Historical replay scorecard</strong><div className="score-header"><span>Measure</span><span>Baseline</span><span>Replay</span></div>{scoreRows.slice(0, 4).map(([label]) => <div key={label}><span>{label}</span><span>—</span><span>—</span></div>)}</div>;
    case 'reviewers': return <div className="roles-visual evidence-figure"><span className="demo-label">{demoLabel}</span>{[['Lease administration', 'Checks the signed source'], ['Center operations', 'Confirms trading dates'], ['Asset management and counsel', 'Approve or leave the case open']].map(([role, action]) => <div key={role}><ShieldCheck size={22} aria-hidden /><span><strong>{role}</strong><small>{action}</small></span></div>)}</div>;
    case 'lineage': return <div className="lineage-visual evidence-figure"><span className="demo-label">{demoLabel}</span>{[['Operating event', 'AFC-E-0903'], ['Signed condition', 'AFC-L017-A02'], ['Review decision', 'LT-001 / LT-002']].map(([label, code]) => <div key={code}><FileText size={22} aria-hidden /><span><strong>{label}</strong><small>{code}</small></span><ArrowRight size={17} aria-hidden /></div>)}</div>;
    default: return <figure className="photo-visual"><img src={`/media/${image || 'dusk.webp'}`} alt="Fictional Alder Ferry Commons retail center" data-drift /><figcaption>Alder Ferry Commons · Fictional property</figcaption></figure>;
  }
}

export function ProductCards() {
  return <div className="offer-grid">{offerOrder.map((product, i) => <article key={product.slug} className={`offer-card tone-${product.tone}`} data-reveal={i % 2 ? 'right' : 'left'}>
    <div className="offer-visual" data-cinematic={i % 2 ? 'right' : 'left'} aria-hidden="true"><Visual type={product.type} image={product.type === 'feed' ? 'aerial.webp' : undefined} compact /></div>
    <div className="offer-copy">{product.type === 'impact' && <span className="mono kicker">First paid evaluation</span>}<h3><Icon product={product.type} size={25} weight="duotone" />{product.name}</h3><p>{product.card}</p><a className="text-button" href={productUrl(product)}>Explore {product.name} <ArrowUpRight size={16} aria-hidden /></a></div>
  </article>)}</div>;
}

export function FAQ({ items, title = 'Before you bring a case.' }) {
  return <section className="faq-band tone-paper"><div data-reveal="left"><span className="mono kicker">Questions and answers</span><h2>{title}</h2></div><div className="faq-list" data-reveal="right">
    {items.map(([question, answer], index) => <details key={question} data-cinematic={index % 2 ? 'right' : 'left'}><summary><Icon name="info" size={17} /><span>{question}</span><CaretDown className="disclosure-caret" size={17} weight="bold" aria-hidden /></summary><div><p>{answer}</p></div></details>)}
  </div></section>;
}

export function Closing({ title = 'Bring a past occupancy change.', copy = 'Tell us which portfolio you manage, what your team uses today, and whether you can authorize signed leases and verified operating dates for a replay.', actions = [pilot, demo] }) {
  return <section className="site-closing tone-dark"><img src="/media/dusk.webp" alt="" loading="lazy" data-drift /><div data-reveal="up"><h2 data-cinematic="right">{title}</h2><p>{copy}</p><div className="action-row">{actions.map((action, index) => <ButtonLink {...action} key={action.href} secondary={index > 0} surface="closing" />)}</div></div></section>;
}
