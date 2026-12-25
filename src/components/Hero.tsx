import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Banknote, Users, ShieldCheck } from 'lucide-react';
import { routes } from '../config/site';
import { features } from '../data/features';
import { reducedMotion } from '../lib/motion';

const facts = [[CalendarDays, 'BS dates and Nepal fiscal year'], [Banknote, 'Amounts in NPR'], [Users, 'For owners and accountants'], [ShieldCheck, 'Pilot access by request']] as const;
const short = ['Accounting', 'Billing', 'Purchases', 'Banking', 'Inventory', 'Costing', 'Payroll', 'Reports'];

/** Eight connected areas around one set of books. */
function Orbit() {
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || reducedMotion()) return;
    const t = setInterval(() => setAt((a) => (a + 1) % features.length), 3200);
    return () => clearInterval(t);
  }, [held]);

  return (
    <div className="orbit" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="orbit__ring orbit__ring--1" aria-hidden="true" />
      <div className="orbit__ring orbit__ring--2" aria-hidden="true" />
      <div className="orbit__core" aria-hidden="true">
        <span key={at}><strong>{short[at]}</strong><small>{features[at].outcome}</small></span>
      </div>
      <ul aria-label="Product areas">
        {features.map(({ id, icon: Icon, title, href }, i) => {
          const a = (i / features.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <li key={id} style={{ left: `${50 + 41 * Math.cos(a)}%`, top: `${50 + 41 * Math.sin(a)}%` }}>
              <a href={href} className={at === i ? 'is-on' : ''} aria-label={title} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)}>
                <Icon size={24} aria-hidden="true" /><span>{short[i]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__aurora" aria-hidden="true" />
      <div className="hero__aurora" aria-hidden="true" />
      <div className="nb-wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__pill">NEXA Books · by NEXA Advisory and Consulting</p>
          <h1 id="hero-title">From the invoice to the <em>ledger.</em></h1>
          <p className="hero__lede">Accounting, billing and inventory software designed for Nepali businesses.</p>
          <p className="hero__sub">Bring sales, stock and books together, so you and your accountant work from the same figures.</p>
          <div className="nb-actions">
            <a className="nb-btn nb-btn--gold" href={routes.preview}>Explore Product Preview <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="nb-btn nb-btn--ghost" href={routes.features}>View Features</a>
          </div>
        </div>
        <Orbit />
      </div>
      <ul className="nb-wrap hero__facts">{facts.map(([Icon, t]) => <li key={t}><Icon size={20} aria-hidden="true" />{t}</li>)}</ul>
    </section>
  );
}
