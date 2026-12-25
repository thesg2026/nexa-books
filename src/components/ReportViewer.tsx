import { useRef, useState } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { demo, figures as f, trialBalance } from '../data/demo';

const n = (x: number) => (x ? x.toLocaleString('en-IN') : '');
type Id = 'statement' | 'ageing' | 'trial' | 'pl' | 'stock' | 'invoice' | 'receipt' | 'movement';
const reports: [Id, string][] = [['statement', 'Customer statement'], ['ageing', 'Receivables ageing'], ['trial', 'Trial balance'], ['pl', 'Profit and loss'], ['stock', 'Stock valuation']];
const titles: Record<Id, string> = { ...(Object.fromEntries(reports) as Record<Id, string>), invoice: `Invoice ${demo.invoice.no}`, receipt: `Receipt ${demo.receipt.no}`, movement: 'Stock movement' };

export function ReportViewer() {
  const [stack, setStack] = useState<Id[]>(['statement']);
  const head = useRef<HTMLHeadingElement>(null);
  const id = stack[stack.length - 1];
  const move = (next: Id[]) => { setStack(next); requestAnimationFrame(() => head.current?.focus()); };
  const Drill = ({ to, children }: { to: Id; children: string }) => <button type="button" className="drill" onClick={() => move([...stack, to])}>{children}</button>;

  const table = (cols: string[], rows: React.ReactNode[][], total?: React.ReactNode[]) => (
    <div className="scroll" tabIndex={0} role="region" aria-label={titles[id]}>
      <table className="rt">
        <thead><tr>{cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        {total && <tfoot><tr>{total.map((c, j) => <td key={j}>{c}</td>)}</tr></tfoot>}
      </table>
    </div>
  );

  const body = {
    statement: table(['Date', 'Voucher', 'Debit', 'Credit', 'Balance'], [
      [demo.invoice.date, <Drill to="invoice">{demo.invoice.no}</Drill>, n(f.invoiced), '', n(f.invoiced)],
      [demo.receipt.date, <Drill to="receipt">{demo.receipt.no}</Drill>, '', n(f.received), n(f.due)],
    ]),
    ageing: table(['Customer', '0–30 days', '31–60', '61–90', '90+'], [[demo.customer, <Drill to="invoice">{n(f.due)}</Drill>, '–', '–', '–']]),
    trial: table(['Account', 'Debit', 'Credit'], trialBalance.map((r) => [
      r.account === 'Accounts receivable' ? <Drill to="statement">{r.account}</Drill> : r.account === 'Sales' ? <Drill to="invoice">{r.account}</Drill> : r.account === 'Cost of goods sold' || r.account === 'Inventory' ? <Drill to="movement">{r.account}</Drill> : r.account,
      n(r.debit), n(r.credit),
    ]), ['Total', n(trialBalance.reduce((s, r) => s + r.debit, 0)), n(trialBalance.reduce((s, r) => s + r.credit, 0))]),
    pl: table(['Line', 'NPR'], [[<Drill to="invoice">Sales</Drill>, n(f.invoiced)], [<Drill to="movement">Cost of goods sold</Drill>, n(f.cost)], ['Gross profit', n(f.grossProfit)], ['Other expenses', '0']], ['Profit before tax', n(f.grossProfit)]),
    stock: table(['Item', 'Units', 'Unit cost', 'Value'], [[<Drill to="movement">{demo.item}</Drill>, f.closingQty, n(demo.stock.unitCost), n(f.closingStockValue)]]),
    invoice: table(['Item', 'Qty', 'Rate', 'Amount'], [[demo.item, demo.invoice.qty, n(demo.invoice.rate), n(f.invoiced)]], ['Total, excl. tax', '', '', n(f.invoiced)]),
    receipt: table(['Detail', 'Value'], [['Received from', demo.customer], ['Method', demo.receipt.method], ['Applied to', demo.invoice.no], ['Amount (NPR)', n(f.received)]]),
    movement: table(['Movement', 'Units', 'Value'], [['Opening', demo.stock.openingQty, n(f.openingStockValue)], [<Drill to="invoice">{`Sold on ${demo.invoice.no}`}</Drill>, `−${demo.invoice.qty}`, `−${n(f.cost)}`]], ['Closing', f.closingQty, n(f.closingStockValue)]),
  }[id];

  return (
    <div className="rv-box">
      <div className="rv-box__bar"><span>Product preview · Sample data · {demo.company} · as of {demo.asOf}</span>
        <button type="button" className="textbtn" onClick={() => setStack(['statement'])}><RotateCcw size={15} aria-hidden="true" />Reset demo</button></div>
      <div className="rv-box__tabs" role="group" aria-label="Choose a report">
        {reports.map(([r, label]) => <button key={r} type="button" aria-pressed={stack[0] === r} onClick={() => setStack([r])}>{label}</button>)}
      </div>
      <div className="rv-box__body" key={id}>
        {stack.length > 1 && <button type="button" className="textbtn" onClick={() => move(stack.slice(0, -1))}><ArrowLeft size={15} aria-hidden="true" />Back to {titles[stack[stack.length - 2]]}</button>}
        <h3 ref={head} tabIndex={-1}>{titles[id]}</h3>
        {body}
        <p>Underlined entries open the record behind the figure. Amounts in NPR, excluding tax.</p>
      </div>
    </div>
  );
}
