import { demo } from './demo';

/** Pure calculation behind the live simulator. Tax excluded. */
export function computeSale(qty: number, rate: number, received: number) {
  const q = Math.min(Math.max(Math.round(qty) || 0, 0), demo.stock.openingQty);
  const invoiced = q * Math.max(rate || 0, 0);
  const paid = Math.min(Math.max(received || 0, 0), invoiced);
  const cost = q * demo.stock.unitCost;
  return {
    qty: q, invoiced, paid, due: invoiced - paid, cost,
    grossProfit: invoiced - cost,
    closingQty: demo.stock.openingQty - q,
    closingValue: (demo.stock.openingQty - q) * demo.stock.unitCost,
  };
}
