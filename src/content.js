export const demoLabel = 'DEMO · SIMULATED DATA';
export const tagline = 'Show which lease obligations a verified occupancy change may trigger.';
export const demo = { href: '/demo', label: 'Explore the fictional walkthrough' };
export const pilot = { href: '/pilot', label: 'Request a paid evaluation' };

export const products = [
  {
    slug: 'lease-terms', name: 'Lease Terms', type: 'terms', tone: 'rose', image: 'terms.webp', motion: 'align',
    title: 'Find the signed condition that governs the review.',
    blurb: 'Extract named-store tests, occupancy thresholds, review windows and remedy language. Compare the original lease with signed amendments and verify each term against its page.',
    card: 'Extract co-tenancy thresholds, named-store requirements and remedy language from signed leases and amendments. Review the source and confirm which version applies.',
    cta: { href: '/demo#amendment', label: 'Inspect the signed amendment' },
    next: 'occupancy-feed',
    sections: [
      ['Start with signed versions.', 'Lease administration supplies approved signed leases and amendments. Keep the signed date, effective date, section and page with every extracted term.', 'versions', 'paper'],
      ['Review what changed.', 'Compare the original 60-day window and the signed 30-day condition. Escalate a conflict or missing amendment to the authorized reviewer.', 'terms', 'blue'],
      ['Carry the approved term into impact review.', 'A reviewed condition travels with its source reference and effective dates. The event comparison starts from that signed version.', 'lineage', 'matcha'],
    ],
    faq: [
      ['Which version applies?', 'An authorized reviewer approves the applicable signed version and effective date. The fictional case uses signed amendment AFC-L017-A02.'],
      ['What if a signed file is missing?', 'Keep the term open for follow-up and identify the missing source and who can supply it.'],
    ],
  },
  {
    slug: 'occupancy-feed', name: 'Occupancy Feed', type: 'feed', tone: 'blue', image: 'aerial.webp', motion: 'survey',
    title: 'Know when trading actually changed.',
    blurb: 'Record verified store closures, replacement openings and occupancy changes at each center. Keep the effective date, source and verifier attached.',
    card: 'Record when a store closes, a replacement opens or occupancy changes. Keep verified dates and unresolved reports visible.',
    cta: { href: '/demo#replay', label: 'Replay the verified closure' },
    next: 'co-tenancy-impact',
    sections: [
      ['See each unit’s operating history.', 'Inspect the closure notice, signed premises schedule and opening confirmation as separate items. The property unit and effective date stay visible.', 'timeline', 'paper'],
      ['Keep uncertainty visible.', 'B-14 has conflicting entries. Center operations owns the missing trading dates, which can change the result from 71% to 76% against a 75% threshold.', 'gap', 'rose'],
      ['Link verified events to the right lease conditions.', 'Carry the dated operating evidence into co-tenancy review. Approved exports and manual inputs are discussed during the pilot.', 'map', 'dark'],
    ],
    faq: [
      ['Which date counts?', 'The operative clause determines what matters. The walkthrough distinguishes signing, premises and verified opening to the public.'],
      ['Can my existing records be used?', 'Start with approved records and assess import and integration requirements during discovery.'],
    ],
  },
  {
    slug: 'co-tenancy-impact', name: 'Co-Tenancy Impact', type: 'impact', tone: 'dark', motion: 'focus',
    title: 'See which leases a verified change may affect.',
    blurb: 'Compare the event with the signed condition, identify the period to review, and open the evidence that supports each flag.',
    card: 'See which leases and reporting periods may be affected by an operating change. Inspect the evidence behind each suggested case.',
    cta: { href: '/demo', label: 'Open the fictional case' },
    next: 'lease-review-record',
    sections: [
      ['Trace the suggested period.', 'The signed amendment allows 30 days. The qualifying replacement opened October 21. The period under review runs October 3–20.', 'timeline', 'paper'],
      ['See what needs a second look.', 'One inline unit’s trading dates determine whether the center clears a 75% threshold. Open the source and route the simulated issue to counsel.', 'gap', 'rose'],
      ['Compare with your current process.', 'Replay 20 events with the same records and authorized reviewer. Compare affected obligations, unsupported flags and time spent reviewing.', 'score', 'blue'],
    ],
    faq: [
      ['What does a flag mean?', 'A flag identifies a potential lease condition and review period supported by cited sources. Authorized staff determine implications.'],
      ['What happens when evidence is incomplete?', 'The case stays open with a named question and owner. B-14 in the walkthrough demonstrates that handoff.'],
    ],
  },
  {
    slug: 'lease-review-record', name: 'Lease Review Record', type: 'record', tone: 'matcha', image: 'folio.webp', motion: 'folio',
    title: 'Keep the decision with the evidence.',
    blurb: 'Package the clause version, property records, proposed finding, open question and approved interpretation in one exportable record.',
    card: 'Package source clauses, operating records, open questions and reviewer decisions in an exportable case record.',
    cta: { href: '/sample-record.json', label: 'Download the fictional record', download: true },
    next: 'lease-terms',
    sections: [
      ['Record who reviewed what.', 'Record the decision, role, rationale, assigned owner and dated history against the proposed finding and relevant signed version.', 'reviewers', 'paper'],
      ['Keep open items in the record.', 'Carry B-14 forward with the owner of the missing evidence and the action required to resolve it.', 'gap', 'rose'],
      ['Hand the record to the asset team.', 'Download the fictional example with the approved review period and unresolved case. Retain the source references alongside each decision.', 'record', 'dark'],
    ],
    faq: [
      ['What is included in the export?', 'The source version and date, suggested finding, gap, assigned reviewer, decision and export status are attached to each case.'],
      ['Who can approve it?', 'Authorized asset managers and counsel confirm interpretation. All walkthrough actions are local simulations.'],
    ],
  },
];

export const scenarios = [
  { id: 'closure', title: 'An anchor closes.', image: 'closed.webp', evidence: 'AFC-E-0903', detail: 'Verify the last trading date, check named-store and vacancy conditions, and build a case queue.' },
  { id: 'opening', title: 'A replacement opens.', image: 'open.webp', evidence: 'AFC-E-1021', detail: 'Compare when trading resumed with the operative lease’s qualifying conditions.' },
  { id: 'threshold', title: 'Inline occupancy may fall short.', image: 'plan.webp', evidence: 'AFC-R-101', detail: 'Follow the signed definition and flag missing dates or ineligible space.' },
  { id: 'handoff', title: 'An issue goes to counsel.', image: 'folio.webp', evidence: 'LT-002', detail: 'Send the source trail, affected period and question that needs interpretation.' },
];

export const faq = [
  ['What is co-tenancy?', 'A lease can tie certain obligations to who is trading at a center or how much space is occupied. Review depends on the signed wording, including amendments.'],
  ['What does document AI do?', 'It proposes structured conditions and cites lease text. The team reviews extracted terms and verifies the underlying events.'],
  ['Who decides what the lease requires?', 'Authorized asset managers and counsel confirm interpretation. The fictional preview records a local decision. Rent adjustments and tenant communications remain with the authorized team.'],
  ['What records are needed?', 'Signed leases, signed amendments, verified closure or opening dates and occupancy evidence where the clause requires it. Name a data owner and reviewer before agreeing scope.'],
  ['Can this fit our existing lease software?', 'The evaluation starts with existing workflows and approved exports. Integration and delivery effort are scoped with the operator.'],
  ['Can I try it now?', 'Yes. The public walkthrough uses fictional records and is available without a login.'],
  ['How much does it cost?', 'The paid replay is quoted separately. The proposed annual license benchmark is 60 000 CZK, scoped by centers and active leases.'],
];

export const scoreRows = [
  ['Affected obligations found', 'Compare event × lease × obligation × period against adjudicated outcomes. Identify matched and missed obligations and period mismatches.'],
  ['Unsupported flags', 'Count proposed flags rejected by the reviewer or missing supporting evidence. Track legitimate open items separately.'],
  ['Review time', 'Measure active minutes to a review-ready record and elapsed time through the decision. Compare medians and distributions.'],
  ['Source completeness', 'Check that signed versions and evidence provenance are attached. Record conflicting dates and missing amendments.'],
  ['Adverse outcomes', 'Log missed reviews, incorrect periods, unauthorized actions and confidentiality incidents with severity and owner.'],
  ['Proceed threshold', 'Agree minimum coverage, maximum unsupported flag rate, review time target and adverse-outcome gates in signed scope.'],
];

export const sources = [
  ['CoStar Real Estate Manager', 'Publishes retail co-tenancy monitoring and automatic alerts for anchor exits or occupancy threshold breaches.', 'https://costarmanager.com/retail-tenants'],
  ['VTS', 'Describes lease abstraction, signed amendment ordering and cited answers across commercial real estate workflows.', 'https://www.vts.com/commercial-real-estate-software'],
  ['MRI ProLease', 'Describes lease management, administration and critical-date workflows.', 'https://www.mrisoftware.com/products/prolease/'],
];

export const resources = [
  { href: '/resources/annotated-case', label: 'Annotated case', detail: 'Follow the signed source and the open question.' },
  { href: '/resources/evaluation-scorecard', label: 'Evaluation scorecard', detail: 'Compare 20 events against your baseline.' },
  { href: '/governance', label: 'Evidence and governance', detail: 'See who can verify, review and approve.' },
  { href: '/sources', label: 'Sources', detail: 'Market context and fictional source register.' },
  { href: '/feedback', label: 'Walkthrough feedback', detail: 'Tell us what your reviewer needs.' },
];
