import { useState } from 'react';
import { Search } from 'lucide-react';
import { features } from '../data/features';
import { catalogue } from '../data/catalogue';
import { PageHero, CtaBand, Section } from '../components/Shared';
import { ModeCompare } from '../components/ModeCompare';
import { Reveal } from '../lib/motion';

export function Features() {
  const [q, setQ] = useState('');
  const list = features.filter((f) => `${f.title} ${f.outcome} ${Object.values(catalogue[f.id]).join(' ')}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHero kicker="Features" title="Every feature, and the question it answers." lede="See who uses it, what they enter, what it updates and which decision it supports. Pilot availability is confirmed when you request access.">
        <label className="search search--hero"><Search size={18} aria-hidden="true" /><span className="sr-only">Search features</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, e.g. stock or credit note" /></label>
      </PageHero>
      <nav className="index" aria-label="Feature index"><div className="nb-wrap">{list.map((f) => <a key={f.id} href={`#${f.id}`}>{f.title.split(/,| and /)[0]}</a>)}</div></nav>
      <div className="sec"><div className="nb-wrap stack">
        <p className="sr-only" role="status">{list.length} feature areas shown</p>
        {list.map((f) => { const c = catalogue[f.id]; const Icon = f.icon; return (
          <Reveal key={f.id}>
            <article className="feat" id={f.id}>
              <div><span className="nb-cards__icon"><Icon size={22} aria-hidden="true" /></span><h2>{f.title}</h2><p>{f.outcome}</p>
                <ul className="tags">{c.includes.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <dl>{[['Who uses it', c.who], ['What they enter', c.enter], ['What it updates', c.updates], ['What it answers', c.answers]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </article>
          </Reveal>); })}
        {!list.length && <p>Nothing matches “{q}”. Try another word or ask the assistant.</p>}
      </div></div>
      <Section tone="white" title="Accounting Only, or with billing"><ModeCompare /></Section>
      <CtaBand />
    </>
  );
}
