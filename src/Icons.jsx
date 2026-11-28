import {
  Archive, ArrowDown, ArrowRight, ArrowUp, CalendarDots, ChartBar, ChatCircleText, ClipboardText,
  ClockCounterClockwise, Compass, CurrencyDollar, DownloadSimple, FileText, Files,
  FolderOpen, GridFour, Info, ListChecks, MapPin, PaperPlaneTilt, PlayCircle, ShieldCheck, SignIn,
  WarningCircle,
} from '@phosphor-icons/react';

const icons = {
  archive: Archive, arrow: ArrowRight, calendar: CalendarDots, checklist: ListChecks,
  compass: Compass, compare: Files, contact: PaperPlaneTilt, document: FileText, down: ArrowDown,
  download: DownloadSimple, evidence: FolderOpen, feedback: ChatCircleText, folder: Archive,
  history: ClockCounterClockwise, info: Info, pilot: ClipboardText,
  pin: MapPin, platform: GridFour, play: PlayCircle, pricing: CurrencyDollar,
  score: ChartBar, shield: ShieldCheck, signIn: SignIn, up: ArrowUp, warning: WarningCircle,
};

const brandGlyphs = {
  cases: 'M2.5 11 5.7 5.5h12.6l3.2 5.5q-2 3.1-4.7 0-2.4 3.1-4.8 0-2.4 3.1-4.8 0-2.7 3.1-4.7 0ZM5 14v4.5H3.5m15.5-4.5v4.5h1.5M9 18.5h6M9 6 7.2 11M15 6l1.8 5',
  terms: 'M12 5.7C9.5 4.3 6 4.2 3.5 5.3v13c2.9-1.1 5.8-1 8.5.6 2.7-1.6 5.6-1.7 8.5-.6v-13c-2.5-1.1-6-1-8.5.4Zm0 0v13M6.4 9.2c1.1-.2 2.1-.1 3 .3m5.2.1c.9-.4 1.9-.5 3-.3m-11.2 3c1.1-.2 2.1-.1 3 .3',
  open: 'M4 20h16M6.5 20V4h10v16M7 4l6.6 1.9V20m-2.3-7.5h.1m6.9-1.5 2.2 1.5-2.2 1.5',
  impact: 'M14.2 5H5v14h14v-7.3M5 14.5h4.3V19m4.2-3.3 5.2-5.5m.6-2.1V4.5m-1.8 1.8h3.6',
  record: 'M11.5 19.5h-6V4.5H13l4 4v2.1m-4-6.1v4h4M8.4 9h2.1m-2.1 3.2h3.3m8.9 4.9a3.7 3.7 0 1 1-7.4 0 3.7 3.7 0 0 1 7.4 0Zm-5.3-.1 1.1 1.1 2-2.2',
};

const routeIcons = {
  '/platform': 'platform', '/use-cases': 'cases', '/pricing': 'pricing', '/demo': 'play',
  '/demo/buyer': 'cases', '/sign-in': 'signIn', '/pilot': 'pilot', '/governance': 'shield',
  '/resources/annotated-case': 'document', '/resources/evaluation-scorecard': 'score',
  '/sources': 'evidence', '/feedback': 'feedback', '/about': 'info', '/contact': 'contact',
  '/privacy': 'shield', '/terms': 'document', '/products/lease-terms': 'terms',
  '/products/occupancy-feed': 'open', '/products/co-tenancy-impact': 'impact',
  '/products/lease-review-record': 'record', '#main': 'up', '#replay': 'play',
  '#scenarios': 'compass', '#workbench': 'evidence',
};
const productIcons = { terms: 'terms', feed: 'open', impact: 'impact', record: 'record' };
const groupIcons = { Platform: 'platform', Evaluate: 'checklist', Resources: 'evidence', Company: 'cases' };

export function Icon({ name, route, product, group, size = 17, weight = 'regular', className = '' }) {
  const key = name ?? productIcons[product] ?? groupIcons[group] ?? routeIcons[route?.split('#')[0] || route];
  const classNames = `ui-icon ${className}`;
  if (brandGlyphs[key]) return <svg className={classNames} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={brandGlyphs[key]} /></svg>;
  const Symbol = icons[key] ?? ArrowRight;
  return <Symbol size={size} weight={weight} className={classNames} aria-hidden="true" focusable="false" />;
}
