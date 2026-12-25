import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { demo, npr } from '../data/demo';
import { computeSale } from '../data/sale';

const start = { qty: demo.invoice.qty, rate: demo.invoice.rate, received: demo.receipt.amount };

export function SaleSimulator() {
  const [v, setV] = useState<{ qty: number; rate: number; received: number }>(start);
  const r = computeSale(v.qty, v.rate, v.received);
  const fields = [
    { key: 'qty', label: 'Units sold', min: 1, max: demo.stock.openingQty, step: 1, show: `${r.qty} units` },
    { key: 'rate', label: 'Selling price per unit', min: 1800, max: 5000, step: 100, show: npr(v.rate) },
    { key: 'received', label: 'Amount received', min: 0, max: r.invoiced, step: 100, show: npr(r.paid) },
  ] as const;
  const out = [
    ['Invoiced', npr(r.invoiced)], ['Still due', npr(r.due)], ['Gross profit', npr(r.grossProfit)],
    ['Stock left', `${r.closingQty} units`], ['Stock value', npr(r.closingValue)], ['Cost of goods sold', npr(r.cost)],
  ];
  return (
    <div className="sim">
      <div className="sim__in">
        {fields.map((f) => (
          <label key={f.key}>
            <span>{f.label}<strong>{f.show}</strong></span>
            <input type="range" min={f.min} max={f.max} step={f.step} value={f.key === 'received' ? r.paid : v[f.key]} aria-valuetext={f.show}
              onChange={(e) => setV({ ...v, received: r.paid, [f.key]: Number(e.target.value) })} />
          </label>
        ))}
        <button type="button" className="textbtn" onClick={() => setV(start)}><RotateCcw size={15} aria-hidden="true" />Reset sample</button>
      </div>
      <div className="sim__out">
        <dl>{out.map(([k, x]) => <div key={k} className={k === 'Still due' ? 'is-focus' : ''}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
        <div className="sim__bar" role="img" aria-label={`${r.closingQty} of ${demo.stock.openingQty} units left`}>
          <span style={{ width: `${(r.closingQty / demo.stock.openingQty) * 100}%` }} />
        </div>
        <p>Illustrative example, excluding tax. Opening stock {demo.stock.openingQty} units at {npr(demo.stock.unitCost)} each.</p>
      </div>
    </div>
  );
}
