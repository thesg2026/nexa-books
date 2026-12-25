import { useState } from 'react';
import { Check, Lock, RotateCcw } from 'lucide-react';
import { demo, figures as f, npr } from '../data/demo';

const steps = [
  ['Match the bank', `Books and sample statement both show ${npr(f.closingBank)}.`],
  ['Review money due', `${demo.customer} still owes ${npr(f.due)}.`],
  ['Check stock', `${f.closingQty} units, valued at ${npr(f.closingStockValue)}.`],
  ['Read the trial balance', 'Debits and credits are equal.'],
  ['Lock the month', 'Planned control: reopening would need approval.'],
];

export function MonthClose() {
  const [n, setN] = useState(0);
  const done = n === steps.length;
  return (
    <div className="close">
      <div>
        <div className="meter" role="progressbar" aria-label="Sample close progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={n}><span style={{ width: `${(n / steps.length) * 100}%` }} /></div>
        <p role="status">{done ? 'Sample close finished.' : `Step ${n + 1} of ${steps.length}: ${steps[n][0]}`}</p>
        <div className="nb-actions">
          <button type="button" className="nb-btn nb-btn--navy" aria-disabled={done} onClick={() => !done && setN(n + 1)}>{done ? <><Lock size={18} aria-hidden="true" />Month closed</> : 'Complete this step'}</button>
          <button type="button" className="textbtn" onClick={() => setN(0)}><RotateCcw size={15} aria-hidden="true" />Start again</button>
        </div>
      </div>
      <ol>
        {steps.map(([t, d], i) => (
          <li key={t} className={i < n ? 'is-done' : i === n ? 'is-now' : ''}>
            <span>{i < n ? <Check size={18} aria-label="Done" /> : i + 1}</span><div><h3>{t}</h3><p>{d}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
