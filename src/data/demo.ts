/**
 * ONE fictional dataset for every preview and report. Tax is excluded.
 * Change inputs here; never type derived figures into components.
 */
export const demo = {
  company: 'Demo Traders (fictional)',
  customer: 'Sample Retail Store',
  item: 'LED panel light',
  asOf: '10 Poush 2083',
  invoice: { no: 'INV-0001', date: '1 Poush 2083', qty: 10, rate: 3000 },
  receipt: { no: 'RCT-0001', date: '5 Poush 2083', amount: 20000, method: 'Bank transfer' },
  stock: { openingQty: 40, unitCost: 1800 },
  openingCash: 100000,
} as const;

const invoiced = demo.invoice.qty * demo.invoice.rate;
const received = demo.receipt.amount;
const cost = demo.invoice.qty * demo.stock.unitCost;
const openingStockValue = demo.stock.openingQty * demo.stock.unitCost;

export const figures = {
  invoiced,
  received,
  due: invoiced - received,
  cost,
  grossProfit: invoiced - cost,
  closingQty: demo.stock.openingQty - demo.invoice.qty,
  openingStockValue,
  closingStockValue: openingStockValue - cost,
  openingCapital: demo.openingCash + openingStockValue,
  closingBank: demo.openingCash + received,
};

export const trialBalance = [
  { account: 'Bank', debit: figures.closingBank, credit: 0 },
  { account: 'Accounts receivable', debit: figures.due, credit: 0 },
  { account: 'Inventory', debit: figures.closingStockValue, credit: 0 },
  { account: 'Cost of goods sold', debit: figures.cost, credit: 0 },
  { account: 'Sales', debit: 0, credit: figures.invoiced },
  { account: 'Capital (opening)', debit: 0, credit: figures.openingCapital },
];

export const npr = (n: number) => `NPR ${n.toLocaleString('en-IN')}`;
