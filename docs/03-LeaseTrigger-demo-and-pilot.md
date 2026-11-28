# LeaseTrigger demo and pilot specification

The public walkthrough follows one verified anchor closure at a fictional retail center. One lease reaches a simulated reviewer decision. A second stays open because an occupancy input is missing. The paid evaluation asks the landlord to replay this workflow against its own baseline.

## Walkthrough and workbench

**Route** `/demo` opens immediately. At the top, show **DEMO · SIMULATED DATA**, **Alder Ferry Commons**, and the headline **One closure. Two leases to review.** Body copy: “Recreate the anchor closure, compare the signed terms, and see how a reviewer handles complete and incomplete evidence.” Buttons: **Start walkthrough** and **Open case queue**. Links to **Reset example**, **Download sample record**, **Give walkthrough feedback**, and **Request a paid evaluation** belong in the appropriate context.

| Step | Screen and action | Result and public interface copy |
|---|---|---|
| Open the property | Pick Anchor A on the center plan or select it in the accessible unit list. Activate **Replay verified closure**. | Riverside Mercantile turns to **Closed · Sep 3, 2026**. Queue reads **2 leases to review**. Moving the date control backward restores the earlier view without editing source data. |
| Add the replacement | Activate **Show verified replacement opening** or choose Oct 21 on the timeline. | Juniper House Market becomes **Open · Oct 21, 2026**. The timeline keeps the vacancy and review periods visible. Case B remains open. |
| Compare the signed terms | Open Case A and choose **Original lease** and **Signed amendment**. Select the highlighted sentence or its source-link button. | The side panel changes source, date, section, page and excerpt. The comparison explains the 60-day original window, 30-day amended window and replacement test. Show **Current signed condition** on the amendment. |
| Inspect the AI-supported finding | Open **Evidence behind this suggestion**. | “Review Oct 3–20, 2026. The signed amendment provides a 30-day window. The verified replacement opened on Oct 21 and meets the illustrated size and use conditions.” The finding lists the signed amendment, closure, opening and size confirmation. |
| Make a reviewer decision | Choose **Approve review period** with the simulated counsel role. A confirmation describes the exact period being approved. Alternatively select **Leave open** and supply a synthetic example reason from the available options. | Approved example: **Review period approved · Simulated counsel**, with a chronological decision entry. Leave-open example: **Open · Reviewer decision pending**. Source records stay read-only. |
| Find the evidence gap | Switch to Case B. Inspect **71% confirmed** and the unresolved B-14 unit. Activate **Route to counsel**. | “Open · Verify B-14’s trading status for Oct 1–20. Including this unit changes the result from 71% to 76% against a 75% threshold.” Record **Counsel follow-up queued · simulation**, assigned to fictional counsel. |
| Export | Use **Download example record** from the case header or completion state. | Export the current example with its approved or open decision, source versions and gaps. Export state reads **Example downloaded**. Each record carries **DEMO · SIMULATED DATA**. |

Workflow states are local to this browser session. The reviewer controls simulate an asset manager or counsel action. Tenant notices and rent updates are outside the walkthrough. The homepage preview links to these same states using section links. Provide direct steps, visible controls and all text in the DOM for keyboard, touch and reduced-motion use.

### Fictional source register

| Source | Version or date | Contents |
|---|---|---|
| AFC-L017 · §12.4, p. 19 | Signed Mar 18, 2022 | Original North Pier Books lease names Riverside Mercantile and allows 60 consecutive calendar days. |
| AFC-L017-A02 · §2, p. 2 | Signed and effective Jun 15, 2026 | Replaces §12.4 with a 30-consecutive-calendar-day window beginning on the first day the anchor stops trading. A replacement qualifies when an operating general merchandise retailer trades to the public in Anchor A across at least 40,000 sq ft. The review period begins after the window and ends the day before qualifying operations resume. |
| AFC-E-0903 · operations closure record | Verified Sep 3, 2026 | Riverside Mercantile stopped trading at Anchor A, effective Sep 3. Verified by fictional center operations. |
| AFC-E-1021 · operating confirmation | Verified Oct 21, 2026 | Juniper House Market began public general merchandise trading at Anchor A on Oct 21. Verified by fictional center operations. |
| AFC-S-004 · signed premises schedule, p. 1 | Signed Oct 8, 2026 | Juniper House Market leases and operates 48,000 sq ft in Anchor A, as confirmed in the operating record. |
| AFC-L041 · §9.2, p. 14 | Signed Aug 9, 2023 | Riverglass Apothecary lease uses 75% of eligible inline leasable area trading to the public, with an Oct 1–20 review window for this example. |
| AFC-R-101 · inline occupancy roll v3 | Snapshot Oct 20, 2026 | 71% of eligible inline area confirmed trading throughout Oct 1–20. B-14 contributes five percentage points if confirmed. |
| AFC-E-1014 · unit observation | Dated Oct 14, 2026 | B-14 has conflicting occupancy entries. Actual trading dates need confirmation from center operations. |

**Case A · LT-001.** September 3 through October 2 are the 30 calendar days of the amended window. October 3 through October 20 is the proposed 18-day review period, inclusive. On October 21 the replacement meets the fictional current condition. Under the original wording the 60-day window would end November 1. The October 21 opening occurs before that date, and the original wording names Riverside Mercantile. The comparison should show **Superseded · 60 days and a named anchor** with the old clause. The confirmed 18-day period comes from the signed amendment. The final example decision is **Review period approved** by simulated counsel. It records no financial adjustment or external notice.

**Case B · LT-002.** The suggested finding is **Possible threshold shortfall · evidence incomplete**. A qualifying replacement at Anchor A does not resolve the distinct inline occupancy test. Outcome remains **Open · Routed to simulated counsel**. Center operations owns the factual follow-up. Counsel reviews interpretation after operations resolves the evidence. The downloadable example includes both cases.

### Fictional source excerpts for the interface

> **AFC-L017 · §12.4, p. 19** — “If Riverside Mercantile ceases trading to the public in Anchor A, the landlord shall have 60 consecutive calendar days beginning on the first day of cessation before the period under review begins.”

> **AFC-L017-A02 · §2, p. 2** — “The 30 consecutive calendar days begin on the first day of cessation of public trading. A qualifying replacement shall trade to the public as a general merchandise retailer in at least 40,000 square feet of Anchor A. The period under review begins after the 30-day window and ends on the day preceding the start of qualifying replacement trading.”

> **AFC-L041 · §9.2, p. 14** — “At least 75 percent of eligible inline leasable area must be trading to the public during the period under review.”

### Record schema

| Field | Example or allowed value |
|---|---|
| Demo label, record ID, property, lease | DEMO · SIMULATED DATA, LT-001, Alder Ferry Commons, AFC-L017 |
| Source references | ID, type, signed/verified/source date, section and page where applicable, version and evidence excerpt |
| Trigger and proposed finding | Verified closure plus opening, proposed review window and explanation |
| Review period and evidence gap | Inclusive start and end, gap with owner or null where resolved |
| Assigned reviewer | Role and fictional display name |
| Reviewed decision and history | Pending, approved review period or open. Store action, actor role, timestamp and rationale. |
| Export status | Ready or example downloaded, with export time when available |
| Effects | Rent adjustment false, tenant notification false |

The linked JSON sample is a prepared fiction snapshot. The later prototype should generate its export from the visitor’s actual local decision state.

### Simulated commercial workspace

**Route** `/demo/buyer` is a distinct concept view linked from the demo and pricing. Put **DEMO · SIMULATED DATA** on the header, account queue, detail, activities and exports. Seed **Marrowgate Retail Partners**, account owner role **Director of Retail Asset Management**, and operator **Lease Administration Manager**. Use invented user names if displayed. No relationship with any real company is implied.

**Account headline:** “Marrowgate Retail Partners.” **Status:** “Discovery · Data permission pending.” **Who owns the decision:** Asset management director sponsors the scope and confirms the renewal decision owner. A data owner authorizes signed versions and occupancy evidence. Authorized counsel adjudicates clause interpretations. **Baseline:** Lease abstract + signed amendment PDFs + site occupancy log + counsel email. **Proposed evaluation:** One portfolio, replay 20 historical events. **Commercial status:** Scope proposed, pilot quote pending, annual license hypothesis $60,000, signed scope pending. **Next action:** Confirm who can sign the paid scope, name the reviewer and get written data approval. Example activity **Nov 12, 2026 · Baseline workflow recorded** and **Nov 18, 2026 · Draft evaluation scope reviewed**. Link to the case workbench as a separate surface.

### Capture plan

- **1440 px desktop.** Capture the real browser workbench after Case A approval and Case B routing. Grid should show queue and both statuses, timeline dates, amendment source ID/section, approved period, unresolved B-14 item, assigned roles and reviewer action. Capture a second full-record image if text would otherwise be compressed.
- **390 px mobile.** Capture the same local decision with the detail panel expanded inline. Full-page browser capture should show the open and approved states, evidence excerpts, dates, decision controls and anchored counsel handoff. A companion viewport capture may show the decision and source together. Keep the persistent demo label legible.
- Store final captures with route, width, case state and capture date. Use original UI assets and synthetic sources. Verify keyboard order, mobile buttons, reduced motion, focus return, date calculation and downloaded fields in the same browser run.

## Paid historical replay

**Public heading:** “Replay 20 events from one retail portfolio.” **Body:** “Compare the cases and periods LeaseTrigger surfaces with the work your team already does. Agree the scoring rules with your authorized reviewer before the replay.” **CTA:** “Request a paid evaluation.”

### Intake and qualification

Collect work email, name, role, organization, work context, range of centers and active leases, current tools, pilot interest, data access status, reviewer availability and explicit follow-up preference. Options for access: **Not yet confirmed**, **Permission in progress**, **Authorized to discuss sharing**. Options for follow-up: **Email me about this request**, **Save my interest without email follow-up** where the final service supports that behavior. Show the requested scope, proposed annual benchmark and pilot quote status before submission. Avoid file uploads and sensitive free text. Show confirmation only after the configured form succeeds, with a clear retry state if it fails. Use demo-only messaging before a private intake endpoint is configured.

Order: offer page → open fictional case → request paid evaluation → verify budget owner, signatory, data owner, operator, reviewer and renewal owner → agree baseline, permissions, fees and signed scope → replay → adjudicate → review with buyer → record proceed, revise or stop. Later integration assessment covers exports, permissions, onboarding effort and maintenance of signed versions and verified property records.

### Evaluation scorecard

| Measure | How to score and compare |
|---|---|
| Affected obligations found | Against adjudicated event × lease × obligation × period records. Record baseline and pilot match, missed obligation and period mismatch counts. |
| Unsupported flags | Count proposed flags rejected by the reviewer or lacking traceable evidence. Track open items separately with the named gap and owner. |
| Review time | Capture comparable active minutes from initial event to review-ready record and record elapsed time through decision separately. Show baseline and pilot medians plus distribution. |
| Source completeness | Count cases with approved source versions and event provenance attached. Record signatures, missing amendments and conflicting operating dates. |
| Adverse outcomes | Log missed review, wrong period, unsupported closure of a case, confidentiality incident or attempted unauthorized action. Assign severity, reviewer and resolution. |
| Proceed threshold | Agree and record minimum coverage, maximum unsupported flag rate, time improvement target and adverse-outcome gates in signed scope. Record the reviewer and how disagreement is adjudicated. |

Use the same signed lease versions and verified dates for both arms. Choose representative events before scoring and include cases with missing evidence. Record separately what current tools already resolved and what required manual follow-up. Agree what qualifies as a supported flag, partial match and legitimate open case before the replay. Report raw counts alongside any rates. Commercial fit, accuracy, integration effort, price, data access and buyer commitments are open evaluation questions.

### Commercial and acquisition notes

- Lead with Co-Tenancy Impact. Reach the asset management director via lease administration providers and property operations advisers. Use the dated closure-to-amendment decision as the sales artifact, then ask for a paid replay and named data owner and reviewer.
- LinkedIn outreach copy: “An anchor closes. The signed amendment changes the review window. Trace the decision in our fictional example, then compare it with a case your team has already completed.” Build a provider or adviser referral path as a proposed channel.
- At the $60,000 annual license hypothesis, 17 equivalent annual customers yield $1.02 million ARR. Use internally as scenario math. Test reachable buyers, willingness to pay, implementation burden and renewal. Expansion depends on signed amendment coverage, verified property timelines and adoption across centers or via administration partners.
- Use creative A for the exact tagline. Use creative B for the annotated case export and an invitation to compare it with the current process. Compare qualified meetings, documented data permission and credible paid-evaluation interest. Keep creative, spend and consent records separate. Make measured performance claims after authorized evaluation.
- Current buying tools include CoStar, other lease administration systems, property operating records and counsel. Portfolio distinction from A45 Matter Deadline: LeaseTrigger links a defined class of retail lease clauses to verified operating events. Matter Deadline concerns law firm matter operations.
- Notion fields for later: buyer, named operator, integration owner, pilot module, data permission, baseline, success threshold, pilot quote, signed scope, decision, source links and rights, demo URL, screenshot verification and next action.

### Analytics contract

| Event | Trigger | Allowed data |
|---|---|---|
| `offer_view` | Module page visible | Module slug and broad entry surface |
| `demo_start` | Visitor explicitly starts the walkthrough | Entry surface and generic demo variant |
| `reviewer_interaction` | Example source opened or local reviewer action taken | Generic action category such as source open, approve or route |
| `pilot_cta_click` | Visitor activates paid evaluation CTA | CTA surface and module slug when applicable |
| `pilot_request_qualified` | Service records a request that meets agreed qualification | Generic qualified count or boolean, allowed campaign bucket only if governed |
| `demo_feedback_submit` | Configured feedback endpoint successfully saves input | Generic submission event |

Keep names, email, organization, form contents, lease or source IDs, decision notes and other case contents out of analytics. Qualify on the service side using agreed role, portfolio fit, paid interest and ability to advance data and review access. Suppress tracking where the visitor’s consent or applicable requirements call for it. Separate ads, contact and pilot records, and verify implementation before publishing the privacy copy.
