'use client';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Pause, Play } from 'lucide-react';
import { CountUp, reducedMotion } from '../lib/motion';
import { ArrowRight, BookOpen, FileText, HandCoins, Check } from 'lucide-react';
import { demo, figures, npr } from '../data/demo';

const tabs = [
  { id: 'invoice', label: 'Invoice', icon: FileText },
  { id: 'receipt', label: 'Receipt', icon: HandCoins },
  { id: 'ledger', label: 'Ledger', icon: BookOpen },
] as const;
type TabId = (typeof tabs)[number]['id'];

export function TransactionPreview() {
  const [active, setActive] = useState<TabId>('invoice');
  const refs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});

  const [playing, setPlaying] = useState(() => !reducedMotion());

  // Walks through the sale until the visitor takes over.
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setActive((a) => tabs[(tabs.findIndex((x) => x.id === a) + 1) % tabs.length].id), 4500);
    return () => clearInterval(t);
  }, [playing]);

  const go = (id: TabId) => { setPlaying(false); setActive(id); refs.current[id]?.focus(); };

  const onKey = (e: KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === active);
    const next = e.key === 'ArrowRight' ? (i + 1) % tabs.length
      : e.key === 'ArrowLeft' ? (i + tabs.length - 1) % tabs.length
      : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    go(tabs[next].id);
  };

  return (
    <figure className="nb-preview" onPointerDown={(e) => { if (!(e.target as Element).closest('.nb-play')) setPlaying(false); }} onFocus={(e) => { if (!e.target.closest('.nb-play')) setPlaying(false); }}>
      <figcaption className="nb-preview__label">
        <span>Product preview · Sample data</span><span className="nb-preview__co">{demo.company}
          <button type="button" className="nb-play" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>
        </span>
      </figcaption>

      <div className="nb-due">
        <div>
          <p className="nb-due__title">Still due from {demo.customer}</p>
          <p className="nb-due__amount"><CountUp value={figures.due} prefix="NPR " /></p>
        </div>
        <dl>
          <div><dt>Invoiced</dt><dd>{npr(figures.invoiced)}</dd></div>
          <div><dt>Received</dt><dd>{npr(figures.received)}</dd></div>
        </dl>
        <div className="nb-due__bar" aria-hidden="true">
          <span style={{ width: `${(figures.received / figures.invoiced) * 100}%` }} />
        </div>
      </div>

      <div className="nb-tabs" role="tablist" aria-label="Follow one sale">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" id={`nb-tab-${id}`} aria-controls={`nb-panel-${id}`}
            aria-selected={active === id} tabIndex={active === id ? 0 : -1}
            ref={(el) => { refs.current[id] = el; }} onClick={() => { setPlaying(false); setActive(id); }} onKeyDown={onKey}>
            <Icon size={18} aria-hidden="true" />{label}
          </button>
        ))}
      </div>

      {/* All panels stay in one grid cell so the card keeps one height. */}
      <div className="nb-panels">
        <div role="tabpanel" id="nb-panel-invoice" aria-labelledby="nb-tab-invoice" tabIndex={0} className={active === 'invoice' ? 'is-active' : ''}>
          <div className="nb-doc__head">
            <h3>Invoice {demo.invoice.no}</h3><span>{demo.invoice.date}</span>
          </div>
          <p className="nb-doc__party">Billed to <strong>{demo.customer}</strong></p>
          <table>
            <thead><tr><th scope="col">Item</th><th scope="col">Qty</th><th scope="col">Rate</th><th scope="col">Amount</th></tr></thead>
            <tbody><tr><td>{demo.item}</td><td>{demo.invoice.qty}</td><td>{demo.invoice.rate.toLocaleString('en-IN')}</td><td>{figures.invoiced.toLocaleString('en-IN')}</td></tr></tbody>
            <tfoot><tr><th scope="row" colSpan={3}>Total (NPR, excluding tax)</th><td>{figures.invoiced.toLocaleString('en-IN')}</td></tr></tfoot>
          </table>
          <p className="nb-status"><span>Part paid</span><strong>{npr(figures.due)} due</strong></p>
          <button type="button" className="nb-next" onClick={() => go('receipt')}>Open the receipt <ArrowRight size={16} aria-hidden="true" /></button>
        </div>

        <div role="tabpanel" id="nb-panel-receipt" aria-labelledby="nb-tab-receipt" tabIndex={0} className={active === 'receipt' ? 'is-active' : ''}>
          <div className="nb-doc__head">
            <h3>Receipt {demo.receipt.no}</h3><span>{demo.receipt.date}</span>
          </div>
          <p className="nb-doc__party">Received from <strong>{demo.customer}</strong></p>
          <table>
            <tbody>
              <tr><th scope="row">Method</th><td>{demo.receipt.method}</td></tr>
              <tr><th scope="row">Applied to</th><td>{demo.invoice.no}</td></tr>
              <tr><th scope="row">Amount received</th><td>{npr(figures.received)}</td></tr>
              <tr><th scope="row">Balance on invoice</th><td>{npr(figures.due)}</td></tr>
            </tbody>
          </table>
          <button type="button" className="nb-next" onClick={() => go('ledger')}>See the ledger entries <ArrowRight size={16} aria-hidden="true" /></button>
        </div>

        <div role="tabpanel" id="nb-panel-ledger" aria-labelledby="nb-tab-ledger" tabIndex={0} className={active === 'ledger' ? 'is-active' : ''}>
          <div className="nb-doc__head">
            <h3>Ledger entries</h3><span className="nb-balanced"><Check size={14} aria-hidden="true" />Debits equal credits</span>
          </div>
          <table>
            <thead><tr><th scope="col">Voucher and account</th><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead>
            <tbody>
              <tr className="nb-group"><th scope="rowgroup" colSpan={3}>{demo.invoice.no} · {demo.invoice.date}</th></tr>
              <tr><td>Accounts receivable</td><td>{figures.invoiced.toLocaleString('en-IN')}</td><td /></tr>
              <tr><td className="nb-indent">Sales</td><td /><td>{figures.invoiced.toLocaleString('en-IN')}</td></tr>
              <tr className="nb-group"><th scope="rowgroup" colSpan={3}>{demo.receipt.no} · {demo.receipt.date}</th></tr>
              <tr><td>Bank</td><td>{figures.received.toLocaleString('en-IN')}</td><td /></tr>
              <tr><td className="nb-indent">Accounts receivable</td><td /><td>{figures.received.toLocaleString('en-IN')}</td></tr>
            </tbody>
          </table>
          <p className="nb-note">Receivable: {figures.invoiced.toLocaleString('en-IN')} − {figures.received.toLocaleString('en-IN')} = <strong>{npr(figures.due)}</strong>. Cost of goods and stock entries are left out of this view.</p>
          <button type="button" className="nb-next" onClick={() => go('invoice')}>Back to the invoice <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
    </figure>
  );
}
