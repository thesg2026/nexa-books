import { ArrowRight, BookOpenCheck, ReceiptText, Boxes, TrendingUp, ShieldCheck, Lock, FileDown, UserCheck, CalendarDays, Banknote, IdCard, Percent } from 'lucide-react';
import { Hero } from '../components/Hero';
import { FeatureSummary } from '../components/FeatureSummary';
import { SaleSimulator } from '../components/SaleSimulator';
import { Section, Steps, switchSteps, FaqList, CtaBand } from '../components/Shared';
import { ModeCompare } from '../components/ModeCompare';
import { Questions, TwoViews } from '../components/Questions';
import { MonthClose } from '../components/MonthClose';
import { FiscalStrip, Versus } from '../components/Extras';
import { Reveal, CountUp } from '../lib/motion';
import { routes } from '../config/site';
import { industries } from '../data/industries';

const flow = [[ReceiptText, 'Invoice', 'The customer is billed'], [Banknote, 'Receipt', 'Payment reduces the due'], [Boxes, 'Stock', 'Quantity and value fall'], [BookOpenCheck, 'Ledger', 'Vouchers post the entries'], [TrendingUp, 'Report', 'Profit and dues show']] as const;
const controls = [['Cashier issues a routine invoice', UserCheck], ['Accountant reviews the entries', BookOpenCheck], ['Mistakes are fixed with a traceable voucher', ShieldCheck], ['Reopening a closed month needs approval', Lock], ['Reports can be exported', FileDown]] as const;
const nepal = [[CalendarDays, 'BS dates and fiscal year', 'Documents and reports follow Shrawan to Ashadh.'], [Banknote, 'NPR amounts', 'Figures use Nepali digit grouping.'], [IdCard, 'PAN/VAT details', 'Kept on parties and invoices.'], [Percent, 'VAT and TDS summaries', 'Planned.']] as const;
const counts = [[8, 'feature areas'], [5, 'sample reports'], [4, 'business workflows'], [4, 'steps to switch']] as const;

export function Home() {
  return (
    <>
      <Hero />
      <div className="counts"><ul className="nb-wrap">{counts.map(([n, l]) => <li key={l}><strong><CountUp value={n} /></strong>{l}</li>)}</ul></div>
      <FeatureSummary />
      <Section kicker="Your questions" title="Ask it the way you would at the counter." lede="Pick a question and see how the sample books answer it."><Questions /></Section>
      <Section tone="white" kicker="Two views, one set of books" title="You and your accountant, looking at the same sale."><Reveal><TwoViews /></Reveal></Section>
      <Section kicker="Connected books" title="One sale updates the whole business." lede="Follow the path from the invoice to the report.">
        <ol className="flow">{flow.map(([Icon, t, d], i) => <li key={t}><Reveal delay={i * 120}><span><Icon size={24} aria-hidden="true" /></span><h3>{t}</h3><p>{d}</p></Reveal></li>)}</ol>
      </Section>
      <Section tone="white" kicker="Live calculator" title="Move a slider. Watch the books respond." lede="Change the sample sale and see what is due, what you earned and what stock is left.">
        <Reveal><SaleSimulator /></Reveal>
      </Section>
      <Section kicker="Month-end" title="Close a sample month yourself." lede="Five steps, using the same sale."><MonthClose /></Section>
      <Section tone="white" kicker="Compare" title="Spreadsheets and connected books."><Reveal><Versus /></Reveal></Section>
      <Section kicker="Operating modes" title="Start where your business is."><ModeCompare /></Section>
      <Section tone="white" kicker="Industries" title="Built around the work you already do.">
        <div className="grid4">{industries.map((x, i) => <Reveal key={x.id} delay={i * 90}><a className="card card--link" href={`${routes.industries}#${x.id}`}><h3>{x.name}</h3><p>{x.intro}</p><span>See workflow <ArrowRight size={16} aria-hidden="true" /></span></a></Reveal>)}</div>
      </Section>
      <Section kicker="Set up for Nepal" title="Local details, where you need them.">
        <FiscalStrip />
        <div className="grid4">{nepal.map(([Icon, t, d], i) => <Reveal key={t} delay={i * 90}><div className="card"><Icon size={24} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
      </Section>
      <Section tone="navy" kicker="Planned safeguards" title="Who can do what, and what gets recorded." lede="These controls are planned. The example uses fictional roles.">
        <ol className="chain">{controls.map(([t, Icon], i) => <li key={t}><Reveal delay={i * 100}><Icon size={22} aria-hidden="true" /><p>{t}</p><em>Planned</em></Reveal></li>)}</ol>
      </Section>
      <Section tone="white" kicker="In the pilot" title="What you can evaluate.">
        <div className="grid4">{[['Follow a sale', 'From invoice to ledger, with your own workflow in mind.'], ['Opening balances', 'See what moving your records would involve.'], ['A month-end close', 'Reconcile, review and lock a sample month.'], ['Compare reports', 'Set the figures beside your current system.']].map(([t, d], i) => <Reveal key={t} delay={i * 90}><div className="card"><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
      </Section>
      <Section kicker="Switching" title="Four steps from spreadsheets to a first close."><Steps items={switchSteps} /></Section>
      <Section tone="white" kicker="Questions" title="Before you request access."><FaqList limit={5} /><p><a className="more" href={routes.faqs}>All questions <ArrowRight size={16} aria-hidden="true" /></a></p></Section>
      <CtaBand />
    </>
  );
}
