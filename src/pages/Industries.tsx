import { useEffect, useState } from 'react';
import { Eye, Check, ArrowRight } from 'lucide-react';
import { industries, industryExtras } from '../data/industries';
import { PageHero, CtaBand, Section } from '../components/Shared';
import { routes } from '../config/site';

export function Industries({ anchor, tick }: { anchor?: string; tick: number }) {
  const [id, setId] = useState<string>('services');
  useEffect(() => { if (industries.some((x) => x.id === anchor)) setId(anchor!); }, [anchor, tick]);
  const x = industries.find((i) => i.id === id)!;
  return (
    <>
      <PageHero kicker="Industries" title="Your day, mapped to your books." lede="Choose your kind of business to see the workflow from first entry to the figure you watch." />
      <Section title="Pick a workflow">
        <div className="seg seg--wide" role="group" aria-label="Business type">
          {industries.map((i) => <button key={i.id} id={i.id} type="button" aria-pressed={id === i.id} onClick={() => setId(i.id)}>{i.name}</button>)}
        </div>
        <div className="wf" key={id} aria-live="polite">
          <p className="wf__intro">{x.intro}</p>
          <ol>{x.steps.map(([t, d], i) => <li key={t} style={{ animationDelay: `${i * 140}ms` }}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
          <p className="wf__watch"><Eye size={18} aria-hidden="true" />Figure to watch: <strong>{x.watch}</strong></p>
        </div>
      </Section>
      <Section tone="white" title={`${x.name}: what to use and what to bring`}>
        <div className="split">
          <div className="card"><h3>Features in this workflow</h3><ul className="links">{industryExtras[id].uses.map(([l, a]) => <li key={a}><a href={`${routes.features}#${a}`}>{l}<ArrowRight size={16} aria-hidden="true" /></a></li>)}</ul></div>
          <div className="card"><h3>Bring to your pilot request</h3><ul className="ticks">{industryExtras[id].bring.map((b) => <li key={b}><Check size={16} aria-hidden="true" />{b}</li>)}</ul></div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
