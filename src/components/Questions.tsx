import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { demo, figures as f, npr, trialBalance } from '../data/demo';
import { routes } from '../config/site';

const items = [
  { q: 'Who still owes me money?', a: 'Each unpaid amount stays linked to its invoice and its age.', link: ['Open receivables ageing', `${routes.preview}#reports`] },
  { q: 'What stock is left, and what did I earn?', a: 'One sale reduces stock and records its cost.', link: ['See inventory features', `${routes.features}#inventory`] },
  { q: 'Where did this report figure come from?', a: 'Follow the figure back to the voucher and the invoice.', link: ['Try the drill-down', `${routes.preview}#reports`] },
  { q: 'What would moving from Excel take?', a: 'Gather opening records, bring them in, then check the totals.', link: ['Open the checklist', routes.resources] },
] as const;

function Visual({ i }: { i: number }) {
  if (i === 0) return (
    <div className="viz">
      <p className="viz__t">Receivables ageing · {demo.customer}</p>
      {[['0–30 days', f.due], ['31–60 days', 0], ['61–90 days', 0], ['Over 90 days', 0]].map(([l, v]) => (
        <div className="bar" key={l}><span>{l}</span><i><b style={{ width: v ? '100%' : '0%' }} /></i><strong>{v ? npr(v as number) : 'Nil'}</strong></div>
      ))}
    </div>
  );
  if (i === 1) return (
    <div className="viz">
      <p className="viz__t">{demo.item}</p>
      <div className="bar"><span>Opening</span><i><b style={{ width: '100%' }} /></i><strong>{demo.stock.openingQty} units</strong></div>
      <div className="bar"><span>After sale</span><i><b style={{ width: `${(f.closingQty / demo.stock.openingQty) * 100}%` }} /></i><strong>{f.closingQty} units</strong></div>
      <div className="viz__sum"><span>Sales {npr(f.invoiced)}</span><span>− Cost {npr(f.cost)}</span><strong>Gross profit {npr(f.grossProfit)}</strong></div>
    </div>
  );
  const chain = i === 2
    ? [['Profit and loss', `Sales ${npr(f.invoiced)}`], ['Voucher', `Sales credit, ${demo.invoice.no}`], ['Invoice', `${demo.invoice.qty} × ${npr(demo.invoice.rate)}`], ['Customer', demo.customer]]
    : [['Gather', 'Balances, unpaid items, stock'], ['Bring in', 'Ask which imports the pilot offers'], ['Verify', 'Match totals with your old books'], ['Close', 'Run the first month-end']];
  return (
    <div className="viz"><ol className="path">{chain.map(([t, d], n) => <li key={t} style={{ animationDelay: `${n * 120}ms` }}><strong>{t}</strong><span>{d}</span></li>)}</ol></div>
  );
}

export function Questions() {
  const [at, setAt] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (at + d + items.length) % items.length;
    setAt(n); refs.current[n]?.focus();
  };
  return (
    <div className="qx">
      <div className="qx__list" role="tablist" aria-label="Business questions" aria-orientation="vertical">
        {items.map((x, i) => <button key={x.q} id={`q-${i}`} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" aria-selected={at === i} aria-controls="q-panel" tabIndex={at === i ? 0 : -1} onClick={() => setAt(i)} onKeyDown={key}>{x.q}</button>)}
      </div>
      <div className="qx__panel" id="q-panel" role="tabpanel" aria-labelledby={`q-${at}`} key={at}>
        <p className="qx__a">{items[at].a}</p>
        <Visual i={at} />
        <p className="viz__note">Product preview · Sample data</p>
        <a className="more" href={items[at].link[1]}>{items[at].link[0]} <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </div>
  );
}

export function TwoViews() {
  const views = [
    { role: 'For the owner', title: 'Know what needs action today.', points: ['Money still due', 'Stock available', 'Gross profit on sales'], rows: [['Still due', npr(f.due)], ['Stock left', `${f.closingQty} units`], ['Gross profit', npr(f.grossProfit)]] },
    { role: 'For the accountant', title: 'Check the figures behind it.', points: ['Vouchers and ledgers', 'Balanced trial balance', 'Month-end close'], rows: [['Total debit', npr(trialBalance.reduce((s, r) => s + r.debit, 0))], ['Total credit', npr(trialBalance.reduce((s, r) => s + r.credit, 0))], ['Difference', 'Nil']] },
  ];
  return (
    <div className="views">
      {views.map((v, i) => (
        <article key={v.role} className={i ? 'view view--dark' : 'view'}>
          <p className="view__role">{v.role}</p><h3>{v.title}</h3>
          <ul>{v.points.map((p) => <li key={p}><Check size={16} aria-hidden="true" />{p}</li>)}</ul>
          <div className="view__screen"><small>Sample data · {demo.company}</small>{v.rows.map(([k, x]) => <p key={k}><span>{k}</span><strong>{x}</strong></p>)}</div>
        </article>
      ))}
    </div>
  );
}
