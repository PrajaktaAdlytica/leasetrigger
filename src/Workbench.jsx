import { useState } from 'react';
import { DownloadSimple, FrameCorners } from '@phosphor-icons/react';
import sample from './sample-export.json';
import { track } from './site-analytics';
import { Icon } from './Icons';
import { ActionButton } from './SiteUI';

export function Workbench({ initialCase = 0, initialSource = 1, isDemo = false }) {
  const [caseIndex, setCaseIndex] = useState(initialCase);
  const [approved, setApproved] = useState(false);
  const [routed, setRouted] = useState(false);
  const [approvedAt, setApprovedAt] = useState('');
  const [routedAt, setRoutedAt] = useState('');
  const [sourceIndex, setSourceIndex] = useState(initialSource);
  const [exported, setExported] = useState(false);
  const activeCase = sample.cases[caseIndex];
  const source = activeCase.source_references[sourceIndex];
  const surface = isDemo ? 'demo' : 'homepage';

  function review(action) {
    const now = new Date().toISOString();
    if (action === 'approve') {
      setApproved(true);
      setApprovedAt(now);
    } else {
      setRouted(true);
      setRoutedAt(now);
    }
    setExported(false);
    track('reviewer_interaction', { action, surface });
  }

  function exportCase() {
    const reviewed = approved ? { ...sample.cases[0].reviewed_decision, timestamp: approvedAt } : { status: 'Pending review' };
    const open = routed ? { ...sample.cases[1].reviewed_decision, timestamp: routedAt } : { status: 'Open · Trading dates missing' };
    const record = {
      ...sample,
      exported_at: new Date().toISOString(),
      cases: sample.cases.map((entry, index) => ({ ...entry, reviewed_decision: index === 0 ? reviewed : open })),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'LeaseTrigger-simulated-review.json';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setExported(true);
  }

  return (
        <section id="workbench" className="workbench" aria-labelledby="workbench-title">
          <div className="workbench-heading" data-enter="left"><span className="mono kicker">The case workbench</span><h2 id="workbench-title" data-cinematic="left">See why two leases need different decisions.</h2><p>At fictional Alder Ferry Commons, an anchor stopped trading September 3. A qualifying replacement opened October 21. Open the signed amendment to inspect the 18-day review period, then see why a second lease stays open.</p></div>
          <div className="workbench-panel" data-enter="right">
            <div className="panel-top" data-cinematic="right"><span><FrameCorners size={20} weight="bold" /> Alder Ferry Commons</span><span className="demo-label">Demo · Simulated data</span></div>
            <div className="case-controls" aria-label="Choose a case">
              {sample.cases.map((entry, index) => <button type="button" key={entry.record_id} aria-pressed={caseIndex === index} onClick={() => { setCaseIndex(index); setSourceIndex(index === 0 ? 1 : 0); setExported(false); }}>
                <span className="mono case-id"><Icon name={index ? "warning" : "document"} size={15} />{entry.record_id}</span><strong>{entry.tenant}</strong><small>{index === 0 ? approved ? 'Period approved' : 'Review ready' : 'Evidence missing'}</small>
              </button>)}
            </div>
            <div className="case-body">
              <div className="case-source" id="amendment">
                <label className="mono case-id" htmlFor="source-picker"><Icon name="evidence" size={15} />Source evidence</label>
                <select id="source-picker" value={sourceIndex} onChange={(event) => { setSourceIndex(Number(event.target.value)); track('reviewer_interaction', { action: 'inspect-source', surface }); }}>
                  {activeCase.source_references.map((source, index) => <option key={source.id} value={index}>{source.version}</option>)}
                </select>
                <span className="mono">{source.id} · {source.date}{source.section && ` · §${source.section}, p. ${source.page}`}</span>
                <p>{source.excerpt}</p>
              </div>
              <div id={caseIndex === 1 ? "case-2" : undefined} className={`case-result ${caseIndex === 1 ? 'open-case' : ''}`}>
                <span className="mono">{caseIndex === 0 ? 'OCT 3–20, 2026' : '75% INLINE TRADING TEST'}</span>
                <h3>{caseIndex === 0 ? approved ? 'Review period approved' : 'Review period proposed' : 'B-14 trading dates missing'}</h3>
                <p>{caseIndex === 0 ? approved ? 'Recorded by simulated landlord counsel.' : 'AI-supported suggestion · The signed amendment and verified dates support an 18-day period.' : '71% is confirmed. With B-14 verified, the total could be 76%. Owner: center operations.'}</p>
                {caseIndex === 0
                  ? <ActionButton icon="checklist" disabled={approved} onClick={() => review('approve')}>{approved ? 'Approval recorded' : 'Approve review period'}</ActionButton>
                  : <ActionButton icon="contact" disabled={routed} onClick={() => review('route')}>{routed ? 'Routed to simulated counsel' : 'Route to counsel'}</ActionButton>}
              </div>
            </div>
            {isDemo && <div className="workbench-notice">Simulated reviewer · Mara Rowe, landlord counsel. Decisions stay in this page session.</div>}
            <div className="panel-bottom"><span aria-live="polite">{exported ? 'Example downloaded' : caseIndex === 0 && approved ? 'Decision recorded locally' : caseIndex === 1 && routed ? 'Case open · counsel follow-up queued' : 'Simulated case record'}</span><button className="text-button" type="button" onClick={exportCase}><DownloadSimple size={19} /> Export example</button></div>
          </div>
        </section>

  );
}
