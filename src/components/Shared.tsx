import { useState, type ReactNode } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { routes, enquiry, contact } from '../config/site';
import { faqs } from '../data/faqs';
import { Reveal } from '../lib/motion';

export function PageHero({ kicker, title, lede, children }: { kicker: string; title: string; lede: string; children?: ReactNode }) {
  return (
    <section className="ph">
      <div className="nb-wrap">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="ph__lede">{lede}</p>
        {children}
      </div>
    </section>
  );
}

export function Section({ id, kicker, title, lede, tone = 'ivory', children }: { id?: string; kicker?: string; title: string; lede?: string; tone?: 'ivory' | 'white' | 'navy'; children: ReactNode }) {
  return (
    <section id={id} className={`sec sec--${tone}`}>
      <div className="nb-wrap">
        <Reveal className="sec__head">
          {kicker && <p className="kicker">{kicker}</p>}
          <h2>{title}</h2>
          {lede && <p>{lede}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta">
      <div className="nb-wrap">
        <Reveal className="cta__box">
          <div>
            <h2>See how it fits your books.</h2>
            <p>Tell us your business type, current software, number of users or branches, and the workflow you most want to improve.</p>
          </div>
          <div className="cta__actions">
            <a className="nb-btn nb-btn--gold" href={enquiry.pilot}>Request Pilot Access <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="nb-btn nb-btn--ghost" href={routes.contact}>All contact options</a>
            <p>Or write to {contact.email}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqList({ group, search = false, limit }: { group?: string; search?: boolean; limit?: number }) {
  const [q, setQ] = useState('');
  const list = faqs.filter((f) => (!group || f.group === group) && `${f.q} ${f.a}`.toLowerCase().includes(q.toLowerCase())).slice(0, limit);
  return (
    <div className="faq">
      {search && (
        <label className="search"><Search size={18} aria-hidden="true" /><span className="sr-only">Search questions</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions, e.g. Excel" />
        </label>
      )}
      <p className="sr-only" role="status">{search ? `${list.length} questions shown` : ''}</p>
      {list.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      {!list.length && <p>No match. Ask us on WhatsApp or at {contact.email}.</p>}
    </div>
  );
}

export const switchSteps = [
  ['Set up company', 'Name, PAN/VAT details, fiscal year and users.'],
  ['Bring opening records', 'Balances, unpaid invoices and bills, stock.'],
  ['Verify balances', 'Compare totals with your old system.'],
  ['Run the first close', 'Reconcile, review and lock the month.'],
];

export function Steps({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <ol className="steps">
      {items.map(([t, d], i) => (
        <li key={t}><Reveal delay={i * 110}><span className="steps__n">{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal></li>
      ))}
    </ol>
  );
}
