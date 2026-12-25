import { useEffect, useState } from 'react';
import { Mail, Phone, MessageCircle, Camera, ThumbsUp, Briefcase, Copy } from 'lucide-react';
import { PageHero, Section, FaqList, Steps, switchSteps, CtaBand } from '../components/Shared';
import { SaleSimulator } from '../components/SaleSimulator';
import { MonthClose } from '../components/MonthClose';
import { Glossary, Versus } from '../components/Extras';
import { Questions, TwoViews } from '../components/Questions';
import { Reveal } from '../lib/motion';
import { contact, enquiry, routes } from '../config/site';

const checklist = ['Opening trial balance', 'Unpaid customer invoices', 'Unpaid supplier bills', 'Stock quantity and cost by warehouse', 'Bank balances and uncleared items', 'Customer and supplier list with PAN', 'Fixed asset register'];
const KEY = 'nexa-switch-checklist';

export function Resources() {
  const [done, setDone] = useState<string[]>(() => { try { const s = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(s) ? s.filter((x) => checklist.includes(x)) : []; } catch { return []; } });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* storage unavailable */ } }, [done]);
  return (
    <>
      <PageHero kicker="Resources" title="Get your records ready." lede="A checklist, sample reports and answers for moving your books." />
      <Section title="Switching checklist" lede="Tick items as you gather them. Your ticks stay in this browser only.">
        <div className="check">
          <div className="meter" role="progressbar" aria-label="Checklist progress" aria-valuemin={0} aria-valuemax={checklist.length} aria-valuenow={done.length}><span style={{ width: `${(done.length / checklist.length) * 100}%` }} /></div>
          <p>{done.length} of {checklist.length} ready</p>
          {checklist.map((c) => <label key={c}><input type="checkbox" checked={done.includes(c)} onChange={(e) => setDone(e.target.checked ? [...done, c] : done.filter((x) => x !== c))} />{c}</label>)}
        </div>
      </Section>
      <Section tone="white" title="Practise a month-end close"><MonthClose /></Section>
      <Section title="Words you will meet" lede="Plain meanings of common accounting and tax terms."><Glossary /></Section>
      <Section tone="white" title="How switching works"><Steps items={switchSteps} /></Section>
      <Section title="Sample reports" lede="Statement, ageing, trial balance, profit and loss, and stock valuation."><a className="nb-btn nb-btn--navy" href={`${routes.preview}#reports`}>Open sample reports</a></Section>
      <CtaBand />
    </>
  );
}

export function Faqs() {
  return (<><PageHero kicker="FAQs" title="Questions, answered plainly." lede="Switching, access, reports, billing and pricing." /><Section title="Search the answers"><FaqList search /></Section><CtaBand /></>);
}

export function Why() {
  return (
    <>
      <PageHero kicker="Why NEXA Books" title="Answers to the questions you already ask." lede="The product is designed around four of them." />
      <Section title="Four business questions"><Questions /></Section>
      <Section tone="white" title="Spreadsheets and connected books"><Versus /></Section>
      <Section title="One sale, two views"><TwoViews /></Section>
      <Section tone="white" title="Try the second question yourself"><SaleSimulator /></Section>
      <CtaBand />
    </>
  );
}

export function About() {
  return (
    <>
      <PageHero kicker="About" title="From NEXA Advisory and Consulting." lede="NEXA Books is accounting software by NEXA Advisory and Consulting Pvt. Ltd." />
      <Section title="Why we are building it">
        <div className="grid3">{[['Purpose', 'Help Nepali business owners and accountants work from the same books.'], ['Practical', 'Start with dues, stock and report figures, then close the month.'], ['Honest', 'Sample data is labelled, planned features are marked and pilot prices are provisional.']].map(([t, d], i) => <Reveal key={t} delay={i * 90}><div className="card"><h3>{t}</h3><p>{d}</p></div></Reveal>)}</div>
        <p className="note">About the parent company: <a href={contact.companyUrl} target="_blank" rel="noopener noreferrer">nexa.com.np</a></p>
      </Section>
      <Section tone="white" title="What we will and will not claim">
        <div className="split">
          <div className="card"><h3>You will see</h3><p>Fictional data labelled as sample data, planned features marked as planned, and provisional prices.</p></div>
          <div className="card"><h3>You will not see</h3><p>Reviews, client numbers or approvals that have not been confirmed.</p></div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

export function Contact() {
  const [copied, setCopied] = useState('');
  const copy = async (v: string) => { try { await navigator.clipboard.writeText(v); setCopied(`${v} copied`); } catch { setCopied(`Select and copy: ${v}`); } };
  const cards = [
    { icon: Phone, t: 'Phone', v: contact.phoneDisplay, href: contact.phoneHref, copy: contact.phoneDisplay },
    { icon: Mail, t: 'Email', v: contact.email, href: enquiry.general, copy: contact.email },
    { icon: MessageCircle, t: 'WhatsApp', v: 'Message the team', href: contact.whatsappUrl },
    { icon: ThumbsUp, t: 'Facebook', v: 'NEXA Advisory and Consulting', href: contact.facebookUrl },
    { icon: Camera, t: 'Instagram', v: 'nexa.advisory.consulting', href: contact.instagramUrl },
    { icon: Briefcase, t: 'LinkedIn', v: 'Company page', href: contact.linkedinUrl },
  ];
  return (
    <>
      <PageHero kicker="Contact" title="Talk to the team." lede="Call, email or message us." />
      <Section title="Contact options">
        <div className="grid3">{cards.map(({ icon: Icon, ...c }) => <div key={c.t} className="card">
          <Icon size={24} aria-hidden="true" /><h3>{c.t}</h3>
          <p><a href={c.href} {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{c.v}</a></p>
          {c.copy && <button type="button" className="textbtn" onClick={() => copy(c.copy!)}><Copy size={15} aria-hidden="true" />Copy</button>}
        </div>)}</div>
        <p role="status" className="note">{copied}</p>
      </Section>
      <Section title="What happens next">
        <Steps items={[['You send the details', 'Business type, software, users and the workflow.'], ['We reply', 'The team answers about pilot availability.'], ['We agree the scope', 'Choose what you want to evaluate.'], ['You try it', 'Check it against your own way of working.']]} />
      </Section>
      <Section id="pilot" tone="white" title="Request pilot access" lede="Include these in your message:">
        <ul className="ask">{['Business type', 'Current software', 'Number of users or branches', 'The workflow you most want to improve'].map((x) => <li key={x}>{x}</li>)}</ul>
        <div className="nb-actions"><a className="nb-btn nb-btn--navy" href={enquiry.pilot}>Email a pilot request</a><a className="nb-btn nb-btn--line" href={enquiry.pricing}>Ask about pricing</a><a className="nb-btn nb-btn--line" href={enquiry.general}>General enquiry</a></div>
        <p className="note">If no mail app opens, write to {contact.email}.</p>
      </Section>
    </>
  );
}
