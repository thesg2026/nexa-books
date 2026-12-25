import { TransactionPreview } from '../components/TransactionPreview';
import { SaleSimulator } from '../components/SaleSimulator';
import { ReportViewer } from '../components/ReportViewer';
import { PageHero, Section, CtaBand } from '../components/Shared';
import { figures, npr, demo } from '../data/demo';
import { CountUp } from '../lib/motion';

export function Preview() {
  return (
    <>
      <PageHero kicker="Product Preview" title="Try the books of a fictional company." lede="Everything here is sample data. Nothing is saved or sent." />
      <Section title="Dashboard" lede={`${demo.company}, as of ${demo.asOf}`}>
        <div className="kpis">
          {[['Still due', figures.due], ['Bank balance', figures.closingBank], ['Gross profit', figures.grossProfit], ['Stock value', figures.closingStockValue]].map(([k, v]) => <div key={k as string}><p>{k}</p><strong><CountUp value={v as number} prefix="NPR " /></strong></div>)}
        </div>
        <p className="note">Product preview · Sample data. Sales {npr(figures.invoiced)}, received {npr(figures.received)}.</p>
      </Section>
      <Section tone="white" title="Follow one sale"><div className="narrow"><TransactionPreview /></div></Section>
      <Section id="reports" title="Read the reports" lede="Choose a report, then open an underlined figure."><ReportViewer /></Section>
      <Section tone="white" title="Change the sale"><SaleSimulator /></Section>
      <CtaBand />
    </>
  );
}
