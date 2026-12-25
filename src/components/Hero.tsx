import { ArrowRight, Check, Package, TrendingUp } from 'lucide-react';
import { routes, enquiry } from '../config/site';
import { demo, figures, npr } from '../data/demo';
import { TransactionPreview } from './TransactionPreview';

export function Hero() {
  return (
    <section className="nb-hero" aria-labelledby="nb-hero-title">
      <div className="nb-hero__bg" aria-hidden="true" />
      <div className="nb-wrap nb-hero__grid">
        <div className="nb-hero__copy">
          <p className="nb-pill"><span /> Pilot access by request · Built by NEXA Advisory</p>
          <h1 id="nb-hero-title">From the invoice to the <em>ledger.</em></h1>
          <p className="nb-lede">NEXA Books is accounting, billing and inventory software designed for Nepali businesses.</p>
          <p className="nb-support">Follow one sale: see what was billed, what was paid, what is still owed, and the entries your accountant would check.</p>
          <div className="nb-actions">
            <a className="nb-btn nb-btn--gold" href={routes.preview}>Explore Product Preview <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="nb-btn nb-btn--ghost" href={routes.features}>View Features</a>
          </div>
          <ul className="nb-ticks">
            {['BS dates and Nepal fiscal year', 'Amounts in NPR', 'Owner and accountant views'].map((t) => <li key={t}><Check size={16} aria-hidden="true" />{t}</li>)}
          </ul>
          <a className="nb-hero__link" href={enquiry.pilot}>Ask for pilot access by email</a>
        </div>
        <div className="nb-stage">
          <TransactionPreview />
          <div className="nb-chips">
          <p className="nb-chip nb-chip--a"><Package size={18} aria-hidden="true" /><span>{demo.item} in stock<strong>{demo.stock.openingQty} → {figures.closingQty} units</strong></span></p>
          <p className="nb-chip nb-chip--b"><TrendingUp size={18} aria-hidden="true" /><span>Gross profit, excl. tax<strong>{npr(figures.grossProfit)}</strong></span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
