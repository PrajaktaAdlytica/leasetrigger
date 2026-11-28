# LeaseTrigger visual directions, second round

Three new directions use the same fictional shopping center and focus on different aspects of the case: the absence of the anchor, the relationship between records and the change in operating dates. Each study is a static visual concept. The timing and interactions below describe how the selected direction would behave on the site.

## 1. The Missing Bay

[Full-size concept](visual-directions-round-2/01-the-missing-bay.png)

**Recommended.** A sandstone model of Alder Ferry Commons fills the hero. Anchor A lifts cleanly out of the model and exposes a rose-colored recess in the shape of the unit. The storefront is believable and the absence is unmistakable. Use the same unit shape as the site’s graphic signature.

**Scroll sequence.** Open with the building seated in the model and the headline already legible. As the visitor enters the scene, the headline rises through line masks and the anchor lifts vertically. A fine leader drops into the exposed space. In the second beat the model becomes a measured plan, using the same outline and screen position for the anchor. The signed amendment slides in from the right and the leader becomes the rule under the relevant clause. The workbench follows in an even, upright grid with the two cases visible.

**Art system.** Matte limestone, olive ink, matcha storefront, dusty red negative space and a blue plan field. Use an editorial serif at a large scale, supported by precise sans-serif labels for dates and evidence. Continue the silhouette across an annotated map, four product artifacts, the approved record and a small footer mark. The building lift is a visual metaphor for the closure. The date label and case content establish what actually happened.

**Mobile.** Use a close crop with the unit silhouette and date on the first screen. A small **Show plan** control moves directly to the plan with the lease card beneath. Deliver the sculptural states as pre-rendered media with an accessible site plan and independent text overlay.

## 2. The Evidence Loom

[Full-size concept](visual-directions-round-2/02-the-evidence-loom.png)

Two archival ribbons carry different kinds of information. Matcha carries the property record. Powder blue carries the signed clause. The ribbons interlock once and an apricot tab identifies the period for review. A detached dusty-red strip represents the missing B-14 trading dates.

**Scroll sequence.** A cropped map enters from the left along the first strip. The dated amendment arrives from the right along the second. Their overlap folds into a single review card. On the next scroll, both strips flatten into a clean source comparison. The missing strip stops short of the workbench, where a labeled gap and the counsel action remain visible. A reviewer action records the decision.

**Art system.** Archive paper, translucent cellulose, visible fiber, olive headings and a deep olive chapter. Keep ribbons large, so they communicate the relationship clearly. Use narrow strips for product evidence and screenshots, and a single folded edge for each major transition. This gives the platform distinctive motion beyond the hero.

**Mobile.** Pre-render the crossing as a still image and show the two sources as separately selectable rows above their shared finding. Keep the unresolved item in its own row and preserve the written reason.

## 3. The Storefront Diptych

[Full-size concept](visual-directions-round-2/03-the-storefront-diptych.png)

One storefront occupies the whole width. The frame holds steady while a vertical slider reveals the same facade on September 3 and October 21. A dusty pink cast marks the closure. Cool blue shows the later operating state. The locked camera makes it clear that the address is the same.

**Scroll sequence.** Lift a short headline against powder blue, then uncover the facade from the bottom. The date divider moves a little on first entry and parks as a usable comparison control. As the user scrolls past, it becomes a tick on a horizontal ruler. An apricot bar fills the October 3–20 review window. The next chapter cuts to known sources beside the two review decisions.

**Art system.** Frontal documentary photography, condensed display type, flat wayfinding labels, dark olive review chapter and pastel overlays. Continue the photo framing in the use-case gallery and choose source excerpts for the tighter product narratives.

**Mobile.** Offer **Sep 3** and **Oct 21** buttons alongside the draggable control. Give the short storefront view a stable aspect ratio so toggling dates preserves the reading position.

## How each direction carries the full site

| Chapter | The Missing Bay | The Evidence Loom | The Storefront Diptych |
|---|---|---|---|
| Problem | Point to one vacancy and reveal two contrasting clause cards. | Show an operating strip meeting two lease strips with different conditions. | Match the same facade across dates and compare the named-anchor and occupancy tests underneath. |
| Four modules | Use a lease plate, map pin, review-period block and signed folio. | Give each module one distinct artifact, from raw source strip to bound record. | Use four documentary crops, each paired with a corresponding piece of UI evidence. |
| Dashboard and demo | The site plan opens into a two-case workbench, with the source panel readable at rest. | The crossing resolves into a source comparison and chronological review record. | The divider becomes a date ruler above the workbench. Let the user select the source or open the case directly. |
| Use cases | A horizontal gallery of variations in the same property model. | A horizontal specimen index of event, term, evidence gap and approved record. | A horizontal comparison rail of storefront crops and signed excerpts. |
| Review and feedback | Two outcome cards. Show the B-14 source gap beside the feedback prompt. | The incomplete strip stops before the join, beside the named missing source. | Show a neutral B-14 detail without a visible trading-status sign, then state what remains unverified. |
| Pilot and pricing | A large annotated portfolio plan sits next to two quiet commercial cards. | An unscored evaluation sheet and two separate fee cards on ivory. | A contact sheet of historical event types sits beside the proposed scope and price cards. |
| Final CTA | Return to the model from above with the selected anchor outlined. | Show a clean, closed review record and the route into the pilot. | Return to the facade at dusk, overlaid with the two visible next steps. |

## Motion for the selected direction

Use Lenis for smooth desktop scrolling and GSAP ScrollTrigger for the page’s signature scene. Let that scene dominate. Use shorter left, right, upward and downward entrances in later chapters to explain where evidence came from and where it goes. Keep the horizontal gallery locally controlled by keyboard, buttons, touch or trackpad. It sits within the native vertical page. No timed reveal is required to reach the demo and pilot. On mobile and under reduced motion, use readable still scenes and manual controls. [Lenis](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger) · [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

## Production copy and imagery

Use the established platform navigation and fictional source register. Show **DEMO · SIMULATED DATA** wherever visiting the illustrative property record. The closed date is September 3, 2026, the replacement opened October 21, 2026, the signed amendment is **AFC-L017-A02**, and the reviewed period is October 3–20. Authorized review determines the recorded decision.

Replace decorative handwriting on the first board with a readable source excerpt. For the Diptych, use **“Same storefront. Two verified dates.”** and remove the generated **OPEN** sign from the B-14 image. The missing operating dates are central to the fictional case.

[ImageGen prompts](visual-directions-round-2/imagegen-prompts.md)
