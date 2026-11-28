# LeaseTrigger

LeaseTrigger is a concept preview for retail landlords reviewing how verified occupancy changes may affect lease obligations. The interactive walkthrough uses fictional records. Evaluation intake and sign-in are simulated in the browser.

## Run locally

```sh
npm ci
npm run dev
```

To test and preview the production build, run:

```sh
npm run test:sites
npm run build
npm run preview
```

On macOS, the included `Open LeaseTrigger.command` launcher opens the built site on port 4187 after dependencies and the build are in place.

## Deploy to Vercel

1. Open [New Project](https://vercel.com/new) and import [PrajaktaAdlytica/leasetrigger](https://github.com/PrajaktaAdlytica/leasetrigger). If it is missing from the list, grant the Vercel GitHub app access to this repository. [Vercel’s GitHub guide](https://vercel.com/docs/git/vercel-for-github)
2. Keep the root directory at the repository root. The committed [Vercel configuration](vercel.json) sets the Vite preset, installation with `npm ci`, build with `npm run build`, and output to `dist/client`. Leave environment variables empty for this preview.
3. Click **Deploy**. After the deployment is ready, open the generated URL and refresh `/demo`, `/products/co-tenancy-impact`, and `/pilot` directly. The SPA rewrite in the repository lets Vercel serve those routes on refresh. [Vercel’s Vite guide](https://vercel.com/docs/frameworks/frontend/vite)
4. Verify that `main` is the production branch. Add a custom domain later through the project’s **Settings → Domains** if you own the domain.

## Project files

- [Current Plumb Line brand kit](docs/LeaseTrigger-Plumb-Line-Brand-Kit.zip) and [individual SVGs and favicons](docs/leasetrigger-plumb-line)
- [Sitemap and website copy](docs/01-LeaseTrigger-sitemap-and-website-copy.md), [research](docs/02-LeaseTrigger-research-and-visual-direction.md), and [demo and pilot scope](docs/03-LeaseTrigger-demo-and-pilot.md)
- [Brand concepts](docs/leasetrigger-logo-concepts), [initial visual directions](docs/visual-directions), and [second-round visual directions](docs/visual-directions-round-2)
- [Desktop and mobile workbench screenshots](docs/leasetrigger-captures) and [browser QA notes](design-qa.md)

The build also prepares Sites packaging under `dist/server` and `dist/.openai`. Vercel serves the static app from `dist/client`.
