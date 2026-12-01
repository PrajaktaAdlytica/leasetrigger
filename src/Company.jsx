export const newsUrl = '/news/redqueen-fund-investment';

export function FundingNotice() {
  return <a className="funding-notice" href={newsUrl}><time dateTime="2026-09-16">16 September 2026</time><span>LeaseTrigger raises USD 725,000 from RedQueen Fund</span><span aria-hidden="true">↗</span></a>;
}

export function CompanyDetails() {
  return <div className="company-details"><address>V Korytech 180/81<br />100 00  Praha<br />CZECHIA</address><p>Czechia</p><span aria-disabled="true">hello@leasetrigger.com</span></div>;
}

export function FundingArticle() {
  return <article className="press-article tone-paper">
    <span className="mono kicker">News · Funding announcement</span>
    <h1>LeaseTrigger raises USD 725,000 from RedQueen Fund.</h1>
    <p className="press-date"><time dateTime="2026-09-16">16 September 2026</time> · Praha, Czechia</p>
    <p>LeaseTrigger announces USD 725,000 in funding from RedQueen Fund. The company develops software that connects verified retail occupancy changes with the co-tenancy conditions written into signed leases and amendments.</p>
    <h2>Connecting operating changes to lease evidence</h2>
    <p>When an anchor closes, a replacement opens or occupancy changes, asset managers need to identify the signed conditions that apply. LeaseTrigger brings the operating timeline, source clause and proposed review period into a case that an authorized reviewer can inspect.</p>
    <p>The platform comprises Lease Terms, Occupancy Feed, Co-Tenancy Impact and Lease Review Record. Its Co-Tenancy Impact evaluation compares a historical replay with the property team’s existing process, using approved lease versions, verified operating dates and a named reviewer.</p>
    <h2>Evidence and human review</h2>
    <p>LeaseTrigger’s public walkthrough uses fictional records to show a proposed review period alongside a separate case with missing evidence. Asset managers and counsel retain responsibility for clause interpretation and decisions.</p>
    <h2>Investor</h2>
    <p>RedQueen Fund supports European founders through capital, technology grants, strategic partners and operating support.</p>
    <p><a href="https://redqueenfund.com" target="_blank" rel="noreferrer">Visit RedQueen Fund ↗</a></p>
    <h2>Company contact</h2><CompanyDetails />
    <p><a href="/pilot">Discuss a Co-Tenancy Impact evaluation ↗</a></p>
  </article>;
}
