/** Single source for contact details, routes and enquiry links. */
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
/**
 * Accounts are not connected yet. When the accounting app is ready, point these
 * at it (for example https://app.example.com/login) and set `live` to true.
 */
export const app = { loginUrl: '/login', signupUrl: '/signup', live: false };

export const routes = {
  login: '/login',
  signup: '/signup',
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
