import { useState } from 'react';
import { Check } from 'lucide-react';
import { enquiry } from '../config/site';
import { PageHero, Section, CtaBand } from '../components/Shared';
import { Reveal } from '../lib/motion';

const plans = [
  { name: 'Starter', price: 'NPR 2,499', per: '/year', items: ['Core accounting', 'Reports', 'Owner and accountant'] },
  { name: 'Business', price: 'NPR 5,999', per: '/year', items: ['Everything in Starter', 'Staff permissions', 'Bulk imports', 'Bank reconciliation', 'Project reporting'] },
  { name: 'Accounting Firm', price: 'from NPR 12,000', per: '/year', items: ['Multi-company workspace', 'Client count agreed with you', 'Scope agreed with you'] },
];
const rows: [string, string, string, string][] = [
  ['Core accounting and reports', 'Yes', 'Yes', 'By scope'], ['Owner and accountant access', 'Yes', 'Yes', 'By scope'],
  ['Staff permissions', 'Contact us', 'Yes', 'By scope'], ['Bulk imports', 'Contact us', 'Yes', 'By scope'],
  ['Bank reconciliation', 'Contact us', 'Yes', 'By scope'], ['Project reporting', 'Contact us', 'Yes', 'By scope'],
  ['Multi-company workspace', 'Contact us', 'Contact us', 'Yes'], ['Users, setup, taxes', 'Contact us', 'Contact us', 'Contact us'],
];
const needs = [['firm', 'I keep books for client companies'], ['staff', 'Staff need their own permissions'], ['bulk', 'I need imports, reconciliation or project reports']] as const;

export function Pricing() {
  const [pick, setPick] = useState<Record<string, boolean>>({});
  const best = pick.firm ? 'Accounting Firm' : pick.staff || pick.bulk ? 'Business' : 'Starter';
  return (
    <>
      <PageHero kicker="Pricing" title="Annual pilot plans." lede="Provisional annual pilot pricing, subject to change. Contact us for limits, taxes and charges." />
      <Section title="Find your plan" lede="Tick what applies to you.">
        <div className="finder">{needs.map(([k, l]) => <label key={k}><input type="checkbox" checked={!!pick[k]} onChange={(e) => setPick({ ...pick, [k]: e.target.checked })} />{l}</label>)}
          <p role="status">Suggested plan: <strong>{best}</strong></p></div>
        <div className="plans">
          {plans.map((p, i) => <Reveal key={p.name} delay={i * 100}><article className={`plan${best === p.name ? ' is-best' : ''}`}>
            <p className="plan__flag">{best === p.name ? 'Matches your answers' : 'Provisional'}</p>
            <h3>{p.name}</h3><p className="plan__price">{p.price}<small>{p.per}</small></p>
            <ul>{p.items.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul>
            <a className="nb-btn nb-btn--navy" href={enquiry.pricing}>Request Pilot Access</a>
          </article></Reveal>)}
        </div>
      </Section>
      <Section tone="white" title="Compare plans">
        <div className="scroll" tabIndex={0} role="region" aria-label="Plan comparison"><table className="cmp">
          <thead><tr><th scope="col">Included</th>{plans.map((p) => <th key={p.name} scope="col">{p.name}</th>)}</tr></thead>
          <tbody>{rows.map(([k, ...v]) => <tr key={k}><th scope="row">{k}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
        </table></div>
      </Section>
      <Section title="Ask these before you choose">
        <div className="grid3">{[['People', 'How many users and branches will work in the books?'], ['Records', 'What must come across: balances, items, unpaid invoices and bills?'], ['Billing', 'Will you issue invoices here, or only keep the accounts?']].map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </Section>
      <Section tone="white" title="Pricing questions">
        <div className="faq">{[['Are these prices final?', 'No. They are provisional annual pilot figures.'], ['Are taxes, setup or training included?', 'Contact us to confirm.'], ['Is a plan the same as an operating mode?', 'No. Accounting Only and Accounting + Billing describe how you work.'], ['How many users or client companies?', 'Contact us with your numbers.']].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </Section>
      <CtaBand />
    </>
  );
}
