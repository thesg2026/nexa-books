import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { demo } from '../data/demo';

const months = ['Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra', 'Baisakh', 'Jestha', 'Ashadh'];

export function FiscalStrip() {
  const at = months.findIndex((m) => demo.asOf.includes(m));
  return (
    <div className="fy">
      <p className="fy__t">Fiscal year 2083/84 · sample report date {demo.asOf}</p>
      <ol>{months.map((m, i) => <li key={m} className={i < at ? 'past' : i === at ? 'now' : ''} aria-current={i === at ? 'date' : undefined}>{m}</li>)}</ol>
    </div>
  );
}

export function Versus() {
  const rows = [
    ['A sale', 'Entered in a bill, a stock sheet and a ledger', 'Recorded once, then used for dues, stock and books'],
    ['Money due', 'Totalled by hand from several sheets', 'Read from the customer statement'],
    ['A report figure', 'Traced through formulas and files', 'Opened to the voucher behind it'],
    ['Month end', 'Depends on copies staying in step', 'A reviewed close, with locking planned'],
  ];
  return (
    <div className="scroll" tabIndex={0} role="region" aria-label="Separate spreadsheets compared with connected books">
      <table className="cmp vs">
        <thead><tr><th scope="col">Task</th><th scope="col">Separate spreadsheets, often</th><th scope="col">NEXA Books is designed for</th></tr></thead>
        <tbody>{rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

const terms = [
  ['BS date', 'A date in the Bikram Sambat calendar used in Nepal.'],
  ['Fiscal year', 'Nepal’s runs from Shrawan to Ashadh.'],
  ['PAN', 'Permanent Account Number issued by the tax authority.'],
  ['VAT', 'Value added tax.'],
  ['TDS', 'Tax deducted at source from certain payments.'],
  ['CBMS', 'The Inland Revenue Department’s central billing monitoring system.'],
  ['Voucher', 'The record of a transaction entered into the books.'],
  ['Trial balance', 'A list of account balances where total debits equal total credits.'],
  ['Receivables ageing', 'Unpaid customer amounts grouped by how old they are.'],
  ['Reconciliation', 'Matching your books against another record, such as a bank statement.'],
];

export function Glossary() {
  const [q, setQ] = useState('');
  const list = terms.filter((t) => t.join(' ').toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <label className="search"><Search size={18} aria-hidden="true" /><span className="sr-only">Search terms</span><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a term, e.g. TDS" /></label>
      <p className="sr-only" role="status">{list.length} terms shown</p>
      <dl className="gloss">{list.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    </>
  );
}

export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const h = document.documentElement.scrollHeight - innerHeight; setP(h > 0 ? scrollY / h : 0); };
    on();
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return <div className="progress" aria-hidden="true" style={{ transform: `scaleX(${p})` }} />;
}
