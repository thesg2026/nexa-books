import { useState } from 'react';

const modes = {
  'Accounting Only': ['In your current billing system or bill book', 'Sales you record or bring in', 'Keep your records, agree a start date and number series, and do not re-enter recorded sales'],
  'Accounting + Billing': ['In NEXA Books, subject to applicable requirements', 'Invoices, credit notes and receipts', 'Billing is already on'],
};
const rows = ['Where invoices are issued', 'What enters the books', 'Adding billing later'];

export function ModeCompare() {
  const [mode, setMode] = useState<keyof typeof modes>('Accounting Only');
  return (
    <div className="mode">
      <div className="seg" role="group" aria-label="Operating mode">
        {(Object.keys(modes) as (keyof typeof modes)[]).map((m) => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>{m}</button>)}
      </div>
      <dl key={mode} aria-live="polite">{rows.map((r, i) => <div key={r}><dt>{r}</dt><dd>{modes[mode][i]}</dd></div>)}</dl>
      <p>Operating modes describe how you work. They are not subscription plans. Live CBMS connection is subject to applicable requirements and activation.</p>
    </div>
  );
}
