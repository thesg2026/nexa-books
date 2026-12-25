import { ArrowRight, BookOpenCheck, ShieldCheck, Lock, FileDown, UserCheck, CalendarDays, Banknote, IdCard, Percent } from 'lucide-react';
import { Hero } from '../components/Hero';
import { Section, Steps, switchSteps, FaqList, CtaBand } from '../components/Shared';
import { Bento, QuestionList, IndustryCards } from '../components/Editorial';
import { FiscalStrip } from '../components/Extras';
import { Reveal } from '../lib/motion';
import { routes } from '../config/site';

const controls = [['Cashier issues a routine invoice', UserCheck], ['Accountant reviews the entries', BookOpenCheck], ['Mistakes are fixed with a traceable voucher', ShieldCheck], ['Reopening a closed month needs approval', Lock], ['Reports can be exported', FileDown]] as const;
const nepal = [[CalendarDays, 'BS dates and fiscal year', 'Documents and reports follow Shrawan to Ashadh.'], [Banknote, 'NPR amounts', 'Figures use Nepali digit grouping.'], [IdCard, 'PAN/VAT details', 'Kept on parties and invoices.'], [Percent, 'VAT and TDS summaries', 'Planned.']] as const;

export function Home() {
  return (
    <>
      <Hero />
      <Section tone="white" kicker="What you can manage" title="Every part of the business, in one set of books."><Bento /></Section>
      <Section kicker="Your questions" title="Clear answers for the person running the business."><QuestionList /></Section>
      <Section tone="white" kicker="Industries" title="Shaped around the work you already do."><IndustryCards /></Section>
      <Section kicker="Set up for Nepal" title="Local details, where you need them.">
        <FiscalStrip />
        <div className="grid4">{nepal.map(([Icon, t, d], i) => <Reveal key={t} delay={i * 90}><div className="card"><Icon size={26} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
      </Section>
      <Section tone="navy" kicker="Planned safeguards" title="Who can do what, and what gets recorded." lede="These controls are planned. The example uses fictional roles.">
        <ol className="chain">{controls.map(([t, Icon], i) => <li key={t}><Reveal delay={i * 100}><Icon size={26} aria-hidden="true" /><p>{t}</p><em>Planned</em></Reveal></li>)}</ol>
      </Section>
      <Section tone="white" kicker="Switching" title="Four steps from spreadsheets to a first close."><Steps items={switchSteps} /></Section>
      <Section kicker="Questions" title="Before you request access."><FaqList limit={5} /><p><a className="more" href={routes.faqs}>All questions <ArrowRight size={16} aria-hidden="true" /></a></p></Section>
      <CtaBand />
    </>
  );
}
