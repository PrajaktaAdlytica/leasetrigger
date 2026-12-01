import { CompanyDetails } from './Company';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDots, FileText } from '@phosphor-icons/react';
import { ActionButton, ButtonLink, Closing, FAQ, FeedFigure, PageHero, Section, TermsFigure, Visual } from './SiteUI';
import { demo, demoLabel, pilot, scoreRows, sources } from './content';
import { Workbench } from './Workbench';
import { track } from './site-analytics';
import { Icon } from './Icons';
import sample from './sample-export.json';

export function DemoPage() {
  const [event, setEvent] = useState(-1);
  const [session, setSession] = useState(0);
  const initialCase = location.hash === '#case-2' ? 1 : 0;

  function replay(index) {
    if (event === -1) track('demo_start', { surface: 'walkthrough' });
    setEvent(index);
  }

  return <>
    <PageHero eyebrow={demoLabel} title="One closure. Two leases to review." blurb="Recreate the anchor closure, compare the signed terms and see how a reviewer handles complete and incomplete evidence." tone="blue" visual={<FeedFigure image="plan.webp" selected={event === -1 ? 0 : event} onSelect={replay} />}>
      <div className="action-row"><a className="button solid" href="#replay" onClick={() => replay(0)}><Icon name="play" className="button-leading" /><span>Start walkthrough</span></a><ButtonLink href="#workbench" label="Open case queue" secondary /></div>
    </PageHero>
    <section className="band replay-zone tone-paper" id="replay">
      <div className="band-content" data-reveal="left"><span className="mono kicker">Alder Ferry Commons · {demoLabel}</span><h2>Replay the occupancy change.</h2><p>Choose Anchor A’s closure, the verified replacement or the separate B-14 evidence gap. The operating record and map selection update together.</p></div>
      <div className="replay-layout">
        <div data-reveal="left"><FeedFigure image="aerial.webp" selected={event === -1 ? 0 : event} onSelect={replay} /></div>
        <div className="replay-steps" data-reveal="right">
          {[['3 September 2026', 'Replay verified closure', 'Riverside Mercantile stops trading. Two lease cases enter the review queue.'], ['21 October 2026', 'Show verified replacement opening', 'Juniper House Market starts public trading. The 18-day review window remains in the timeline.'], ['14 October 2026', 'Inspect B-14’s evidence gap', 'The conflicting operating entries still need verification.']].map(([date, label, description], index) => <button type="button" key={date} aria-pressed={event === index} onClick={() => replay(index)}><CalendarDots size={23} aria-hidden /><span><small>{date}</small><strong>{label}</strong><span>{description}</span></span></button>)}
          <a href="#workbench" className="text-button">Compare the signed sources <ArrowRight size={16} aria-hidden /></a>
        </div>
      </div>
      <p className="replay-status" role="status">{event === -1 ? 'Choose a verified event to begin.' : ['Closure replayed · 2 leases to review.', 'Replacement opening replayed · Oct 3–20 remains under review.', 'B-14 remains open · Center operations owns verification.'][event]}</p>
    </section>
    <Workbench key={session} initialCase={session === 0 ? initialCase : 0} initialSource={initialCase && session === 0 ? 2 : 1} isDemo />
    <Section kicker="Walkthrough controls" title="Keep the example for discussion." text="The export records both cases and includes the simulated decisions you made. Start over at any time or open the fictional buyer account to see how a paid evaluation could be scoped." tone="paper" visual={<Visual type="record" compact />}>
      <div className="action-row"><ActionButton icon="history" secondary onClick={() => { setSession(session + 1); setEvent(-1); const element = document.getElementById('replay'); element.scrollIntoView({ block: 'start' }); }}>Reset example</ActionButton><ButtonLink href="/demo/buyer" label="Open the simulated buyer account" /><ButtonLink href="/feedback" label="Give walkthrough feedback" secondary /></div>
    </Section>
    <Closing />
  </>;
}

const buyerTabs = [
  ['Evaluation scope', 'Proposed historical replay', [['Pilot module', 'Co-Tenancy Impact'], ['Portfolio scope', 'One portfolio · 20 historical events'], ['Pilot quote', 'Pending'], ['Annual license hypothesis', '60 000 CZK'], ['Signed scope', 'Pending']]],
  ['Data permission', 'Data permission pending', [['Data access', 'Written authorization pending'], ['Baseline workflow', 'Lease abstract, signed amendment PDFs, site occupancy log and counsel email'], ['Reviewer', 'Authorized landlord counsel to be named'], ['Renewal owner', 'To be confirmed by asset management']]],
  ['Activity', 'Simulated account activity', [['Nov 12, 2026', 'Baseline workflow recorded'], ['Nov 18, 2026', 'Draft evaluation scope reviewed'], ['Next action', 'Confirm who can sign the paid scope, name the reviewer and obtain data approval.']]],
];

export function BuyerPage() {
  const [index, setIndex] = useState(0);
  const [tab, title, rows] = buyerTabs[index];
  return <>
    <PageHero eyebrow={`Simulated buyer account · ${demoLabel}`} title="Marrowgate Retail Partners" blurb="Review the baseline process, data access and next commercial step in this simulated buyer account." tone="matcha" visual={<Visual type="photo" image="aerial.webp" />} actions={[{ href: '/demo#workbench', label: 'Open case workbench' }]} />
    <section className="band buyer-account tone-paper"><div data-reveal="up" className="buyer-panel">
      <div className="artifact-top"><strong>Discovery · Data permission pending</strong><span className="demo-label">{demoLabel}</span></div>
      <div className="buyer-roles" data-cinematic="right"><div><span className="mono">Buyer</span><strong>Director of Retail Asset Management</strong></div><div><span className="mono">Operator</span><strong>Lease Administration Manager</strong></div></div>
      <div className="figure-tabs" aria-label="Buyer account view">{buyerTabs.map(([name], i) => <button type="button" key={name} aria-pressed={i === index} onClick={() => setIndex(i)}><Icon name={["pilot", "shield", "history"][i]} size={16} />{name}</button>)}</div>
      <div className="buyer-detail artifact-enter" key={tab}><h2>{title}</h2><dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>
    </div></section>
    <Closing />
  </>;
}

function ScopeCard({ dataAccess }) {
  return <aside className="scope-card"><div className="scope-image" data-cinematic="left"><img src="/media/aerial.webp" alt="Fictional retail center used in the Co-Tenancy Impact example" data-drift /></div><div><span className="mono kicker">Proposed evaluation scope</span><h2>20 historical events.</h2><dl>{[['Portfolio', 'One retail portfolio'], ['Pilot quote', 'Pending · quoted by scope'], ['Annual license benchmark', '60 000 CZK proposed'], ['Data access', dataAccess || 'Not yet selected']].map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></div></aside>;
}

function Input({ name, label, type = 'text', required = true, options, autoComplete, onChange }) {
  return <label className="input-field" htmlFor={name}><span>{label}{!required && ' (optional)'}</span>
    {options ? <select name={name} id={name} required={required} defaultValue="" onChange={onChange}><option value="" disabled>Select an option</option>{options.map((option) => <option key={option}>{option}</option>)}</select>
      : type === 'textarea' ? <textarea name={name} id={name} required={required} maxLength={700} rows={5} />
      : <input id={name} name={name} type={type} required={required} autoComplete={autoComplete} maxLength={160} />}
  </label>;
}

const roles = ['Asset management director', 'Lease administration', 'Lease analyst', 'Property operations', 'Counsel or authorized reviewer', 'Provider or adviser', 'Other'];
const followUp = ['Email me about this request', 'Record my preference without email follow-up'];
const accessOptions = ['Not yet confirmed', 'Permission in progress', 'Authorized to discuss sharing'];
const intakes = {
  pilot: ['Request a paid Co-Tenancy Impact evaluation.', 'Tell us enough about your portfolio to scope the replay. Your team will need signed versions, verified operating dates and an authorized reviewer.', 'Preview evaluation request'],
  feedback: ['What would make the case easier to review?', 'Which source, approval or exception would your team need to see?', 'Preview walkthrough feedback'],
  contact: ['Talk through your co-tenancy workflow.', 'Tell us whether you manage a portfolio, run lease administration or advise property operations.', 'Preview contact inquiry'],
};

export function IntakePage({ mode }) {
  const [dataAccess, setDataAccess] = useState('');
  const [status, setStatus] = useState('');
  const [title, blurb, verb] = intakes[mode];
  const isPilot = mode === 'pilot';
  const isFeedback = mode === 'feedback';

  function submit(event) {
    event.preventDefault();
    if (isPilot) {
      const fields = new FormData(event.currentTarget);
      const qualified = fields.get('interest') === 'Discuss a paid evaluation' && fields.get('role') === 'Asset management director' && fields.get('access') !== 'Not yet confirmed';
      if (qualified) track('pilot_request_qualified', { qualified: true, surface: 'pilot-preview' });
    } else if (isFeedback) track('demo_feedback_submit', { surface: 'feedback-preview' });
    setStatus('Preview complete. Your entries were cleared and no request was sent.');
    event.currentTarget.reset();
    setDataAccess('');
  }
  return <>
    <PageHero eyebrow={isPilot ? 'Paid evaluation' : isFeedback ? 'Walkthrough feedback' : 'Contact LeaseTrigger'} title={title} blurb={blurb} tone={isFeedback ? 'rose' : 'blue'} />
    <section className="intake-layout tone-paper">
      <div data-reveal="left">{isPilot ? <ScopeCard dataAccess={dataAccess} /> : isFeedback ? <Visual type="gap" compact /> : <div className="contact-links"><CompanyDetails />
        {[['Portfolio evaluation', 'Scope a historical replay.', '/pilot'], ['Provider or adviser', 'Inspect a review record you can share.', '/resources/annotated-case'], ['Workspace access', 'See how the fictional example works.', '/demo']].map(([label, description, href]) => <a key={label} href={href}><strong><Icon route={href} />{label}</strong><span>{description}</span><ArrowUpRight size={20} /></a>)}</div>}</div>
      <form className="site-intake" onSubmit={submit} onChange={() => status && setStatus('')} data-reveal="right">
        <h2>{isPilot ? 'Evaluation intake' : isFeedback ? 'Walkthrough feedback' : 'Contact inquiry'}</h2><p>This is a local preview. Use sample information. Form entries stay in this browser until you leave the page or submit the preview.</p>
        <div className="form-fields" data-cinematic="right">
          {!isFeedback && <Input name="full-name" label="Name" autoComplete="name" />}
          <Input name="email" label="Work email" type="email" required={!isFeedback} autoComplete="email" />
          <Input name="role" label="Role" options={roles} />
          {!isFeedback && <Input name="organization" label="Organization" autoComplete="organization" />}
          {isPilot && <>
            <Input name="centers" label="Centers in scope" options={['1', '2–5', '6–20', '21 or more']} />
            <Input name="leases" label="Active leases" options={['Under 100', '100–499', '500–999', '1,000 or more', 'Still gathering data']} />
            <Input name="baseline" label="Current system or workflow" options={['Lease administration software', 'Property operations records and spreadsheets', 'Counsel-led review', 'Combination of tools', 'Other']} />
            <Input name="interest" label="Pilot interest" options={['Discuss a paid evaluation', 'Discuss annual licensing', 'Evaluate readiness first']} />
            <Input name="access" label="Data access" options={accessOptions} onChange={(event) => setDataAccess(event.target.value)} />
            <Input name="reviewer" label="Reviewer availability" options={['Authorized reviewer identified', 'Reviewer to be named', 'Unsure']} />
          </>}
          {isFeedback && <Input name="stage" label="Workflow stage" options={['Signed lease version', 'Operating date', 'Review period', 'Reviewer decision', 'Export or handoff']} />}
          {!isPilot && <Input name="message" label={isFeedback ? 'What would your reviewer need?' : 'How can we help?'} type="textarea" />}
          <Input name="follow-up" label="Follow-up choice" options={followUp} />
        </div>
        <div className="action-row"><ActionButton type="submit" icon={isPilot ? "pilot" : isFeedback ? "feedback" : "contact"}>{verb}</ActionButton><a href="/privacy" className="text-button">Privacy</a></div>
        <p className="intake-status" role="status">{status}</p>
      </form>
    </section>
    {isPilot && <Section title="What you’ll need for the evaluation." text="Bring signed leases and amendments, verified occupancy dates and a named authorized reviewer. Agree on the baseline, paid scope and success threshold before the replay." tone="matcha" visual={<Visual type="lineage" />} action={{ href: '/resources/evaluation-scorecard', label: 'View the evaluation scorecard' }} />}
  </>;
}

export function ScorecardPage() {
  return <>
    <PageHero eyebrow="Evaluation scorecard" title="How to compare with your current review process." blurb="Replay the same portfolio events using the same evidence. Score affected obligations, unsupported flags and active review time with your authorized reviewer." tone="blue" actions={[{ href: '/pilot', label: 'Discuss the scorecard' }, { href: '/evaluation-scorecard.csv', label: 'Download blank scorecard', download: true }]} visual={<Visual type="score" />} />
    <Section title="Agree the scoring rules before replay." text="Choose 20 representative events in one portfolio. Run both workflows against the same approved sources and retain raw counts alongside rates." tone="paper">
      <div className="score-detail" data-reveal="up">{scoreRows.map(([label, method], i) => <article key={label} data-cinematic={i % 2 ? 'right' : 'left'}><strong><Icon name="score" />{label}</strong><p>{method}</p><div className="mono">Baseline — &nbsp; Replay —</div></article>)}</div>
    </Section>
    <Section title="Decide what allows the work to proceed." text="The budget owner approves the scope, the data owner authorizes representative records, and the named reviewer commits to the comparison protocol. Review outcomes with the buyer before deciding to proceed, revise or stop." tone="matcha" visual={<Visual type="reviewers" />} action={pilot} />
    <Closing />
  </>;
}

export function GovernancePage() {
  return <>
    <PageHero eyebrow="Evidence and governance" title="Every suggestion has a source and a reviewer." blurb="Keep signed versions and verified dates attached to the case, so the people authorized to interpret the lease can make the decision." tone="matcha" actions={[{ href: '/pilot', label: 'Review pilot prerequisites' }, demo]} visual={<Visual type="lineage" />} />
    <Section title="Set permissions before sharing records." text="Agree who owns the signed lease versions, verifies operating dates and can authorize use in the evaluation. Use approved imports and representative property data." tone="paper" visual={<Visual type="reviewers" />} reverse />
    <Section title="Keep incomplete evidence visible." text="Name the missing fact, evidence owner and assigned reviewer. The simulated workbench records decisions locally. Authorized staff retain responsibility for interpretation, rent and tenant communications." tone="rose" visual={<Visual type="gap" />} />
    <Section title="Keep the decision history with the export." text="The reviewed record includes source version and date, proposed finding, gap, reviewer and decision. Discuss retention, access and integration requirements as part of pilot scoping." tone="dark" visual={<Visual type="record" />} reverse action={{ href: '/products/lease-review-record', label: 'Explore Lease Review Record' }} />
  </>;
}

export function SourcesPage() {
  const register = Array.from(new Map(sample.cases.flatMap((entry) => entry.source_references).map((source) => [source.id, source])).values());
  return <>
    <PageHero eyebrow="Sources" title="Market and walkthrough sources." blurb="Explore existing retail lease administration tools and see which records were created for the fictional walkthrough." tone="paper" actions={[{ href: '/resources/annotated-case', label: 'Read the annotated case' }]} visual={<Visual type="lineage" />} />
    <Section title="Market references" text="Compare the proposed workflow with monitoring your team already uses, existing lease administration records and counsel’s current process." tone="blue">
      <div className="reference-grid" data-reveal="up">{sources.map(([vendor, text, href], i) => <article key={vendor} data-cinematic={i % 2 ? 'right' : 'left'}><h3><Icon name="evidence" />{vendor}</h3><p>{text}</p><a className="text-button" href={href} target="_blank" rel="noreferrer">Read source <ArrowUpRight size={15} /></a></article>)}</div>
    </Section>
    <Section kicker={demoLabel} title="Fictional source register." tone="paper">
      <div className="source-register" data-reveal="up">{register.map((source) => <article key={source.id}><FileText size={22} weight="duotone" aria-hidden /><div><strong>{source.version}</strong><span className="mono">{source.id} · {source.date}</span><p>{source.excerpt}</p></div></article>)}</div>
    </Section>
  </>;
}

export function SignInPage() {
  const [checked, setChecked] = useState(false);
  return <>
    <section className="sign-in tone-dark"><div className="sign-in-art" data-reveal="left"><img src="/media/plan.webp" alt="Alder Ferry Commons site plan" /><Visual type="impact" compact /></div>
      <form data-reveal="right" onSubmit={(event) => { event.preventDefault(); setChecked(true); event.currentTarget.reset(); }}>
        <span className="mono kicker">Workspace access</span><h1>Sign in to your LeaseTrigger workspace.</h1><p>Review portfolio events, signed terms and decisions in one workspace. Workspace access is in preview.</p>
        <Input name="work-email" label="Work email" type="email" autoComplete="email" />
        <ActionButton type="submit" icon="signIn">Check preview access</ActionButton>
        <p role="status">{checked ? 'Workspace sign-in is not connected. Open the public walkthrough to continue.' : ''}</p>
        <div className="action-row"><ButtonLink href="/demo" label="Open the public walkthrough" secondary /><a className="text-button" href="/contact">Get access help</a></div>
      </form>
    </section>
  </>;
}

const policies = {
  privacy: ['Privacy', 'How the concept preview handles entries and activity.', [
    ['Walkthrough and exports', 'The fictional walkthrough stores example decisions in page memory. Downloaded exports contain simulated records.'],
    ['Forms and contact preference', 'The local forms let you preview an intake. Form entries are cleared on preview submission and are never sent to a service.'],
    ['Activity', 'This preview records generic interaction events in browser session storage. The events exclude contact information and case contents.'],
    ['Retention and choices', 'You can close the browser tab or clear its local site data. The privacy terms for any paid evaluation are agreed as part of authorized scope.'],
  ]],
  terms: ['Concept preview terms', 'Proposed workflows and simulated records.', [
    ['Fictional data', 'LeaseTrigger illustrates possible workflows using fictional records. Example downloads contain the same simulated evidence and decisions.'],
    ['Review authority', 'Authorized asset managers and counsel decide lease implications in an actual evaluation. Tenant notices and rent decisions remain with the authorized team.'],
    ['Paid evaluation', 'Pilot terms, data permissions, delivery and scope are agreed separately with the portfolio’s authorized parties.'],
    ['Sample use', 'Use the example to discuss the proposed workflow and comparison criteria. Contact LeaseTrigger about a scoped evaluation.'],
  ]],
};

export function PolicyPage({ type }) {
  const [title, blurb, sections] = policies[type];
  return <>
    <PageHero eyebrow="Concept preview" title={title} blurb={blurb} tone="paper" />
    <section className="policy tone-paper"><div className="policy-index" data-reveal="left"><FileText size={34} weight="duotone" aria-hidden />{sections.map(([label], i) => <a key={label} href={'#policy-' + i}>{label}</a>)}</div>
      <div data-reveal="right">{sections.map(([label, text], i) => <article id={'policy-' + i} key={label}><h2>{label}</h2><p>{text}</p></article>)}<ButtonLink href="/contact" label="Contact LeaseTrigger" secondary /></div>
    </section>
  </>;
}
