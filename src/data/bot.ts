import { faqs } from './faqs';
import { contact } from '../config/site';

export type Reply = { text: string; link?: [string, string] };

const rules: { keys: RegExp; reply: Reply }[] = [
  { keys: /log ?in|sign ?(up|in)|register|my account|password/i, reply: { text: 'Online accounts are not open yet. You can request pilot access.', link: ['Request pilot access', '/contact#pilot'] } },
  { keys: /price|cost|plan|fee|npr|paisa|rate/i, reply: { text: faqs.find((f) => f.group === 'Pricing')!.a, link: ['See pricing', '/pricing'] } },
  { keys: /excel|switch|migrat|import|move/i, reply: { text: faqs[0].a, link: ['Switching checklist', '/resources'] } },
  { keys: /ird|cbms|vat|tax|e-?bill/i, reply: { text: faqs.find((f) => f.q.includes('CBMS'))!.a, link: ['Contact the team', '/contact'] } },
  { keys: /report|ledger|trial|profit|statement|ageing|demo|preview|try/i, reply: { text: 'You can open five sample reports and follow the figures back to the voucher.', link: ['Open sample reports', '/product-preview#reports'] } },
  { keys: /stock|inventory|pos|warehouse|manufactur/i, reply: { text: 'The plan covers stock by warehouse, retail POS and product costing. Confirm pilot availability with the team.', link: ['Inventory features', '/features#inventory'] } },
  { keys: /accountant|user|access|permission|staff/i, reply: { text: faqs.find((f) => f.group === 'Access')!.a, link: ['Pricing', '/pricing'] } },
  { keys: /pilot|start|sign|access|join|register/i, reply: { text: 'Send a pilot request with your business type, current software, users or branches and the workflow to improve.', link: ['Request pilot access', '/contact#pilot'] } },
  { keys: /contact|phone|call|email|human|person|whatsapp/i, reply: { text: `Call ${contact.phoneDisplay} or email ${contact.email}.`, link: ['Contact options', '/contact'] } },
  { keys: /^\s*(hi|hello|hey|namaste|नमस्ते)\b/i, reply: { text: 'Namaste. Ask me about pricing, switching from Excel, reports, billing or pilot access.' } },
];

export const quick = ['Pricing', 'Switch from Excel', 'Sample reports', 'IRD and CBMS', 'Talk to a person'];

export const answer = (q: string): Reply =>
  rules.find((r) => r.keys.test(q))?.reply ?? { text: `I don't have an answer for that. The team can help on WhatsApp or at ${contact.email}.`, link: ['Contact options', '/contact'] };
