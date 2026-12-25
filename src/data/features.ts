import { BookOpenCheck, ReceiptText, ShoppingCart, Landmark, Boxes, Factory, Users, ChartColumn, type LucideIcon } from 'lucide-react';
import { routes } from '../config/site';

export type Feature = { id: string; icon: LucideIcon; title: string; outcome: string; href: string; status?: 'planned' };

/** Set status: 'planned' for anything not available in the pilot. Confirm each one before launch. */
const f = (id: string, icon: LucideIcon, title: string, outcome: string): Feature => ({ id, icon, title, outcome, href: `${routes.features}#${id}` });

export const features: Feature[] = [
  f('accounting', BookOpenCheck, 'Accounting and month-end close', 'Trace a ledger balance back to the voucher behind it.'),
  f('sales', ReceiptText, 'Sales, billing and collections', 'See who still owes you, invoice by invoice.'),
  f('purchases', ShoppingCart, 'Purchases, expenses and payables', 'Know which supplier bills are unpaid and when they fall due.'),
  f('banking', Landmark, 'Cash, banking and reconciliation', 'Match your books to the bank statement and find the gaps.'),
  f('inventory', Boxes, 'Inventory, warehouses and retail POS', 'Check what is available at each warehouse or counter.'),
  f('manufacturing', Factory, 'Manufacturing and product costing', 'See what a batch cost, from raw material to finished goods.'),
  f('payroll', Users, 'Payroll and fixed assets', 'Carry salaries and depreciation through to the ledger.'),
  f('reports', ChartColumn, 'Reports, Nepal settings and permissions', 'Read reports by Nepal fiscal year, with access set by role.'),
];
