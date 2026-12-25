import { Mail, Phone, MessageCircle, Camera, ThumbsUp, Briefcase, Globe, ArrowUp } from 'lucide-react';
import { contact, routes, enquiry } from '../config/site';

const cols: [string, [string, string][]][] = [
  ['Product', [['Product Preview', routes.preview], ['Sample reports', `${routes.preview}#reports`], ['Features', routes.features], ['Pricing', routes.pricing]]],
  ['Industries', [['Service businesses', `${routes.industries}#services`], ['Retail and wholesale', `${routes.industries}#trade`], ['Manufacturers', `${routes.industries}#manufacturing`], ['Accounting firms', `${routes.industries}#firms`]]],
  ['Company and help', [['Why NEXA Books', routes.why], ['About', routes.about], ['Resources', routes.resources], ['FAQs', routes.faqs], ['Contact', routes.contact]]],
];
const social = [
  { label: 'Facebook', href: contact.facebookUrl, icon: ThumbsUp },
  { label: 'Instagram', href: contact.instagramUrl, icon: Camera },
  { label: 'LinkedIn', href: contact.linkedinUrl, icon: Briefcase },
  { label: 'nexa.com.np', href: contact.companyUrl, icon: Globe },
];

export function SiteFooter() {
  return (
    <footer className="ft">
      <div className="nb-wrap">
        <div className="ft__grid">
          <div>
            <p className="ft__brand">NEXA Books</p>
            <p>Accounting, billing and inventory software designed for Nepali businesses, by NEXA Advisory and Consulting Pvt. Ltd.</p>
            <ul className="ft__contact">
              <li><a href={contact.phoneHref}><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a></li>
              <li><a href={enquiry.general}><Mail size={16} aria-hidden="true" />{contact.email}</a></li>
              <li><a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" />WhatsApp us</a></li>
            </ul>
          </div>
          {cols.map(([title, links]) => (
            <nav key={title} aria-label={title}><h2>{title}</h2><ul>{links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul></nav>
          ))}
        </div>
        <ul className="ft__social">
          {social.map(({ label, href, icon: Icon }) => <li key={label}><a href={href} target="_blank" rel="noopener noreferrer"><Icon size={17} aria-hidden="true" />{label}</a></li>)}
        </ul>
        <div className="ft__notes">
          <p>Product screens use fictional sample data and exclude tax. Feature availability is confirmed when you request pilot access. Live CBMS connection is subject to applicable requirements and activation.</p>
          <p>© {new Date().getFullYear()} NEXA Advisory and Consulting Pvt. Ltd. <a href="#main"><ArrowUp size={14} aria-hidden="true" />Back to top</a></p>
        </div>
      </div>
    </footer>
  );
}
