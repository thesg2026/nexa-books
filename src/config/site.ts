/** Single source for contact details, navigation and enquiry links. */
export const contact = {
  phoneDisplay: '+977 976-855-3322',
  phoneHref: 'tel:+9779768553322',
  email: 'info@nexa.com.np',
  companyUrl: 'https://nexa.com.np',
  whatsappUrl: 'https://wa.me/9779768553322',
  facebookUrl: 'https://www.facebook.com/nexaadvisoryandconsulting/',
  instagramUrl: 'https://instagram.com/nexa.advisory.consulting',
  // As published on nexa.com.np. The URL with %20 in the brief is not used.
  linkedinUrl: 'https://www.linkedin.com/company/nexa-advisory-and-consulting',
} as const;

/** Change these if the repository already uses different paths. */
export const routes = {
  home: '/',
  features: '/features',
  industries: '/industries',
  preview: '/product-preview',
  pricing: '/pricing',
  resources: '/resources',
  faqs: '/faqs',
  why: '/why-nexa-books',
  about: '/about',
  contact: '/contact',
} as const;

const mailto = (subject: string, body: string) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const enquiry = {
  pilot: mailto(
    'NEXA Books pilot access request',
    ['Business type:', 'Current software (or Excel / paper):', 'Number of users:', 'Number of branches:', 'Workflow I most want to improve:', '', 'Name:', 'Business name:', 'Phone:'].join('\r\n'),
  ),
  pricing: mailto('NEXA Books pricing question', ['Business type:', 'Plan I am looking at:', 'Number of users or companies:', 'My question:'].join('\r\n')),
  general: mailto('NEXA Books general enquiry', ''),
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; note: string }[] };

export const nav: NavItem[] = [
  { label: 'Product', href: routes.preview, children: [
    { label: 'Product Preview', href: routes.preview, note: 'Try the sample company' },
    { label: 'Why NEXA Books', href: routes.why, note: 'What it is for' },
    { label: 'About', href: routes.about, note: 'NEXA Advisory and Consulting' },
  ] },
  { label: 'Features', href: routes.features, children: [
    { label: 'Accounting and close', href: `${routes.features}#accounting`, note: 'Vouchers and ledgers' },
    { label: 'Sales and collections', href: `${routes.features}#sales`, note: 'Invoices and receipts' },
    { label: 'Inventory and POS', href: `${routes.features}#inventory`, note: 'Stock by warehouse' },
    { label: 'All features', href: routes.features, note: 'Full catalogue' },
  ] },
  { label: 'Industries', href: routes.industries, children: [
    { label: 'Service businesses', href: `${routes.industries}#services`, note: 'Bill and collect' },
    { label: 'Retail and wholesale', href: `${routes.industries}#trade`, note: 'Stock and credit sales' },
    { label: 'Manufacturers', href: `${routes.industries}#manufacturing`, note: 'Materials to cost' },
    { label: 'Accounting firms', href: `${routes.industries}#firms`, note: 'Client companies' },
  ] },
  { label: 'Pricing', href: routes.pricing },
  { label: 'Resources', href: routes.resources, children: [
    { label: 'Switching checklist', href: `${routes.resources}#onboarding`, note: 'Move from Excel' },
    { label: 'Sample reports', href: `${routes.preview}#reports`, note: 'Read before you ask' },
    { label: 'FAQs', href: routes.faqs, note: 'Common questions' },
    { label: 'Contact', href: routes.contact, note: 'Phone, email, social' },
  ] },
];
