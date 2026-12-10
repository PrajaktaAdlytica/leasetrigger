import { HomeTeam, TeamPage } from './Team';
import { useEffect, useRef } from 'react';
import Home from './Home';
import { FundingArticle, FundingNotice } from './Company';
import { AboutPage, AnnotatedPage, PlatformPage, PricingPage, ProductPage, UseCasesPage } from './Marketing';
import { BuyerPage, DemoPage, GovernancePage, IntakePage, PolicyPage, ScorecardPage, SignInPage, SourcesPage } from './Pages';
import { ButtonLink, SiteFooter, SiteHeader, usePageMotion } from './SiteUI';
import { products } from './content';

const pages = {
  '/news': ['News', FundingArticle],
  '/news/redqueen-fund-investment': ['RedQueen Fund investment', FundingArticle],
  '/platform': ['Platform', PlatformPage],
  '/use-cases': ['Use cases', UseCasesPage],
  '/pricing': ['Pricing', PricingPage],
  '/demo': ['Fictional walkthrough', DemoPage],
  '/demo/buyer': ['Simulated buyer account', BuyerPage],
  '/resources/annotated-case': ['Annotated case', AnnotatedPage],
  '/resources/evaluation-scorecard': ['Evaluation scorecard', ScorecardPage],
  '/pilot': ['Paid evaluation', IntakePage, { mode: 'pilot' }],
  '/feedback': ['Walkthrough feedback', IntakePage, { mode: 'feedback' }],
  '/contact': ['Contact', IntakePage, { mode: 'contact' }],
  '/governance': ['Evidence and governance', GovernancePage],
  '/about': ['About', AboutPage],
  '/team': ['Team', TeamPage],
  '/sources': ['Sources', SourcesPage],
  '/sign-in': ['Sign in', SignInPage],
  '/privacy': ['Privacy', PolicyPage, { type: 'privacy' }],
  '/terms': ['Concept preview terms', PolicyPage, { type: 'terms' }],
  ...Object.fromEntries(products.map((product) => ['/products/' + product.slug, [product.name, ProductPage, { product }]])),
};

function NotFound() {
  return <section className="page-hero hero-simple tone-blue"><div className="page-hero-content"><span className="mono kicker">Page unavailable</span><h1>Find your way back.</h1><p>Open the platform overview or return to the fictional workbench.</p><div className="action-row"><ButtonLink href="/platform" label="Explore the platform" /><ButtonLink href="/demo" label="Open the walkthrough" secondary /></div></div></section>;
}

function Detail({ Page, props }) {
  const ref = useRef(null);
  usePageMotion(ref);
  return <main id="main" className="page-content" ref={ref}><Page {...props} /></main>;
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const [title, Page, props] = pages[path] ?? ['Page unavailable', NotFound];
  useEffect(() => {
    document.title = path === '/' ? 'LeaseTrigger — Retail lease review' : title + ' | LeaseTrigger';
    if (!window.location.hash) return;
    const id = window.location.hash.slice(1);
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [path, title]);
  return <div className="site site-full"><SiteHeader /><FundingNotice />{path === '/' ? <Home teamSection={<HomeTeam />} /> : <Detail Page={Page} props={props} />}<SiteFooter /></div>;
}
