import { Mail, Phone, ArrowUp, ArrowUpRight, Globe } from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import { contact, routes, enquiry } from '../config/site';

const cols: [string, [string, string][]][] = [
  ['Product', [['Product Preview', routes.preview], ['Sample reports', `${routes.preview}#reports`], ['Pricing', routes.pricing], ['Why NEXA Books', routes.why]]],
  ['Features', [['Accounting', `${routes.features}#accounting`], ['Sales and billing', `${routes.features}#sales`], ['Inventory and POS', `${routes.features}#inventory`], ['Banking', `${routes.features}#banking`], ['All features', routes.features]]],
  ['Industries', [['Service businesses', `${routes.industries}#services`], ['Retail and wholesale', `${routes.industries}#trade`], ['Manufacturers', `${routes.industries}#manufacturing`], ['Accounting firms', `${routes.industries}#firms`]]],
  ['Company', [['About', routes.about], ['Resources', routes.resources], ['FAQs', routes.faqs], ['Contact', routes.contact], ['Log in', routes.login], ['Sign up', routes.signup]]],
];

const reach = [
  { label: 'Call us', value: contact.phoneDisplay, href: contact.phoneHref, icon: <Phone size={22} aria-hidden="true" />, tone: 'gold' },
  { label: 'Email us', value: contact.email, href: enquiry.general, icon: <Mail size={22} aria-hidden="true" />, tone: 'gold' },
  { label: 'WhatsApp', value: 'Message the team', href: contact.whatsappUrl, icon: <FaWhatsapp size={26} aria-hidden="true" />, tone: 'wa' },
];

const social = [
  { label: 'Facebook', href: contact.facebookUrl, icon: <FaFacebookF aria-hidden="true" />, tone: 'fb' },
  { label: 'Instagram', href: contact.instagramUrl, icon: <FaInstagram aria-hidden="true" />, tone: 'ig' },
  { label: 'LinkedIn', href: contact.linkedinUrl, icon: <FaLinkedinIn aria-hidden="true" />, tone: 'in' },
  { label: 'WhatsApp', href: contact.whatsappUrl, icon: <FaWhatsapp aria-hidden="true" />, tone: 'wa' },
  { label: 'NEXA Advisory website', href: contact.companyUrl, icon: <Globe size={20} aria-hidden="true" />, tone: 'web' },
];

const out = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export function SiteFooter() {
  return (
    <footer className="ft">
      <div className="nb-wrap">
        <ul className="ft__reach">
          {reach.map((r) => (
            <li key={r.label}><a href={r.href} {...out(r.href)}><span className={`ft__ico ft__ico--${r.tone}`}>{r.icon}</span><span><small>{r.label}</small><strong>{r.value}</strong></span><ArrowUpRight size={18} aria-hidden="true" /></a></li>
          ))}
        </ul>
        <div className="ft__grid">
          <div>
            <p className="ft__brand"><span className="hd__mark" aria-hidden="true">N</span>NEXA Books</p>
            <p>Accounting, billing and inventory software designed for Nepali businesses, by NEXA Advisory and Consulting Pvt. Ltd.</p>
            <ul className="ft__social">
              {social.map((s) => <li key={s.label}><a className={`ft__s--${s.tone}`} href={s.href} {...out(s.href)} aria-label={s.label} title={s.label}>{s.icon}</a></li>)}
            </ul>
          </div>
          {cols.map(([title, links]) => (
            <nav key={title} aria-label={title}><h2>{title}</h2><ul>{links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul></nav>
          ))}
        </div>
        <p className="ft__word" aria-hidden="true">NEXA Books</p>
        <div className="ft__notes">
          <p>Product screens use fictional sample data and exclude tax. Feature availability is confirmed when you request pilot access. Live CBMS connection is subject to applicable requirements and activation.</p>
          <p>© {new Date().getFullYear()} NEXA Advisory and Consulting Pvt. Ltd. <a href="#main">Back to top <ArrowUp size={14} aria-hidden="true" /></a></p>
        </div>
      </div>
    </footer>
  );
}
