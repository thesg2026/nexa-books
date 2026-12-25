import { MonitorPlay, Target, Building2, Briefcase, Store, Factory, Calculator, ListChecks, ChartColumn, CircleHelp, Phone, type LucideIcon } from 'lucide-react';
import { routes } from '../config/site';
import { features } from './features';

export type MenuLink = { label: string; note: string; href: string; icon: LucideIcon };
export type Menu = { label: string; href: string; links: MenuLink[]; aside: { title: string; text: string; cta: string; href: string } };

export const menus: Menu[] = [
  { label: 'Product', href: routes.preview, links: [
    { label: 'Product Preview', note: 'Explore a sample company', href: routes.preview, icon: MonitorPlay },
    { label: 'Why NEXA Books', note: 'The questions it answers', href: routes.why, icon: Target },
    { label: 'About', note: 'NEXA Advisory and Consulting', href: routes.about, icon: Building2 },
  ], aside: { title: 'From the invoice to the ledger', text: 'Accounting, billing and inventory designed for Nepali businesses.', cta: 'See the preview', href: routes.preview } },
  { label: 'Features', href: routes.features, links: features.map((f) => ({ label: f.title, note: f.outcome, href: f.href, icon: f.icon })),
    aside: { title: 'Full catalogue', text: 'Who uses each feature, what they enter and what it updates.', cta: 'All features', href: routes.features } },
  { label: 'Industries', href: routes.industries, links: [
    { label: 'Service businesses', note: 'Bill the work and collect', href: `${routes.industries}#services`, icon: Briefcase },
    { label: 'Retail and wholesale', note: 'Stock, counter and credit sales', href: `${routes.industries}#trade`, icon: Store },
    { label: 'Manufacturers', note: 'From materials to unit cost', href: `${routes.industries}#manufacturing`, icon: Factory },
    { label: 'Accounting firms', note: 'Several client companies', href: `${routes.industries}#firms`, icon: Calculator },
  ], aside: { title: 'Your workflow', text: 'See the steps from first entry to the figure you watch.', cta: 'All industries', href: routes.industries } },
  { label: 'Pricing', href: routes.pricing, links: [
    { label: 'Starter · NPR 2,499/year', note: 'Core accounting and reports (provisional)', href: routes.pricing, icon: ListChecks },
    { label: 'Business · NPR 5,999/year', note: 'Staff permissions and imports (provisional)', href: routes.pricing, icon: ChartColumn },
    { label: 'Accounting Firm · from NPR 12,000/year', note: 'Multi-company workspace (provisional)', href: routes.pricing, icon: Calculator },
  ], aside: { title: 'Annual pilot plans', text: 'Prices are provisional and subject to change.', cta: 'Compare plans', href: routes.pricing } },
  { label: 'Resources', href: routes.resources, links: [
    { label: 'Switching checklist', note: 'Prepare to move from Excel', href: routes.resources, icon: ListChecks },
    { label: 'Sample reports', note: 'Read them before you ask', href: `${routes.preview}#reports`, icon: ChartColumn },
    { label: 'FAQs', note: 'Common questions', href: routes.faqs, icon: CircleHelp },
    { label: 'Contact', note: 'Phone, email and social', href: routes.contact, icon: Phone },
  ], aside: { title: 'Need a person?', text: 'Tell us how your business works today.', cta: 'Contact the team', href: routes.contact } },
];
