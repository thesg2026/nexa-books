import { ArrowRight, Briefcase, Store, Factory, Calculator } from 'lucide-react';
import { features } from '../data/features';
import { industries } from '../data/industries';
import { routes } from '../config/site';
import { Reveal } from '../lib/motion';

const spans = ['b7 bento--navy', 'b5 bento--gold', 'b4', 'b4', 'b4', 'b4', 'b3', 'b5 bento--navy'];

export function Bento() {
  return (
    <ul className="bento">
      {features.map(({ id, icon: Icon, title, outcome, href, status }, i) => (
        <li key={id} className={spans[i]}>
          <a href={href} onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`); }}>
            <span className="bento__icon"><Icon size={26} aria-hidden="true" /></span>
            <h3>{title}</h3><p>{outcome}</p>
            {status === 'planned' && <span className="nb-tag">Planned</span>}
            <span className="bento__more">Explore <ArrowRight size={16} aria-hidden="true" /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const questions = [
  ['Who still owes me money?', 'Customer statements and ageing keep every unpaid amount tied to its invoice.', `${routes.features}#sales`],
  ['What stock is left, and what did I earn?', 'A sale updates stock and records its cost, so margin is visible.', `${routes.features}#inventory`],
  ['Where did this figure come from?', 'Your accountant can follow a report figure to the voucher behind it.', `${routes.features}#accounting`],
  ['What would moving from Excel take?', 'Gather opening records, verify the totals, then run a first close.', routes.resources],
];

export function QuestionList() {
  return (
    <ol className="qlist">
      {questions.map(([q, a, href], i) => (
        <li key={q}><Reveal delay={i * 80}><a href={href}><span aria-hidden="true">0{i + 1}</span><h3>{q}</h3><p>{a}</p><ArrowRight size={22} aria-hidden="true" /></a></Reveal></li>
      ))}
    </ol>
  );
}

const icons = [Briefcase, Store, Factory, Calculator];

export function IndustryCards() {
  return (
    <div className="ind">
      {industries.map((x, i) => {
        const Icon = icons[i];
        return (
          <Reveal key={x.id} delay={i * 90}>
            <a href={`${routes.industries}#${x.id}`}>
              <span className="ind__icon"><Icon size={30} aria-hidden="true" /></span>
              <h3>{x.name}</h3><p>{x.intro}</p>
              <ol>{x.steps.map(([t]) => <li key={t}>{t}</li>)}</ol>
              <span className="ind__more">See workflow <ArrowRight size={16} aria-hidden="true" /></span>
            </a>
          </Reveal>
        );
      })}
    </div>
  );
}
