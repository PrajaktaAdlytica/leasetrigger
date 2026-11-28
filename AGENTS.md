# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## LeaseTrigger motion direction

The selected visual direction is the Storefront Diptych from the second concept round. Preserve the same-storefront comparison, powder-blue and pink imagery, olive technical chapter and matcha workbench. The supplied Atlas recording is a motion reference for pinned scene progression, masked titles, technical steps and the image-led ending. Use LeaseTrigger's own imagery, copy and interface.

The approved brand uses The Plumb Line, option 1. Use the traced LeaseTrigger lettering and brass surveyor’s mark on light surfaces, the reverse lockup on dark surfaces, and the simplified plumb-bob drawing for favicons. Use the custom storefront and product glyphs for category navigation and familiar Phosphor icons for controls. Keep hover feedback quiet and add directional reveals alongside the original homepage motion. The homepage Use Cases chapter translates vertical scrolling into horizontal scenario movement, with a manual horizontal rail on touch, short viewports, and reduced motion.
