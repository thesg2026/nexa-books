'use client';
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type MouseEvent as RMouseEvent } from 'react';
import { ArrowRight, ChevronDown, Menu, X, Phone, Mail } from 'lucide-react';
import { routes, enquiry, contact, app } from '../config/site';
import { menus } from '../data/menu';

const desktopHover = () => matchMedia('(hover: hover) and (min-width: 1061px)').matches;

export function SiteHeader({ path = '/' }: { path?: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<number>(undefined);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const close = () => { clearTimeout(timer.current); setOpen(null); setDrawer(false); };

  useEffect(() => {
    const down = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const trigger = ref.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]');
      close(); trigger?.focus();
    };
    document.addEventListener('pointerdown', down);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key); clearTimeout(timer.current); };
  }, []);

  const enter = (label: string) => (e: RPointerEvent) => {
    if (e.pointerType !== 'mouse' || !desktopHover()) return;
    clearTimeout(timer.current); setOpen(label);
  };
  const leave = (e: RPointerEvent) => {
    if (e.pointerType !== 'mouse' || !desktopHover()) return;
    timer.current = window.setTimeout(() => setOpen(null), 180);
  };
  // A mouse click keeps the hovered menu open; touch and keyboard toggle it.
  const press = (label: string) => (e: RMouseEvent) => setOpen((o) => (e.detail > 0 && desktopHover() ? label : o === label ? null : label));

  return (
    <>
    <a className="nb-skip" href="#main">Skip to content</a>
    <div className="top">
      <div className="nb-wrap top__row">
        <p>Accounting software by NEXA Advisory and Consulting</p>
        <a href={contact.phoneHref}><Phone size={14} aria-hidden="true" />{contact.phoneDisplay}</a>
        <a href={enquiry.general}><Mail size={14} aria-hidden="true" />{contact.email}</a>
        <a className="top__cta" href={enquiry.pilot}>Request Pilot Access <ArrowRight size={14} aria-hidden="true" /></a>
      </div>
    </div>
    <header className={`hd${scrolled ? ' is-scrolled' : ''}`} ref={ref}>
      <div className="nb-wrap hd__row">
        <a className="hd__brand" href={routes.home} onClick={close}>
          <span className="hd__mark" aria-hidden="true">N</span>
          <span><strong>NEXA Books</strong><small>by NEXA Advisory</small></span>
        </a>
        <button type="button" className="hd__burger" aria-label="Menu" aria-expanded={drawer} aria-controls="hd-nav" onClick={() => { setDrawer(!drawer); setOpen(null); }}>
          {drawer ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="hd-nav" className={`hd__nav${drawer ? ' is-open' : ''}`} aria-label="Main">
          <ul>
            {menus.map((m) => (
              <li key={m.label} onPointerEnter={enter(m.label)} onPointerLeave={leave}
                onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen((o) => (o === m.label ? null : o)); }}>
                <button type="button" className={`hd__link${path === m.href ? ' is-current' : ''}`} aria-expanded={open === m.label} aria-controls={`mega-${m.label}`} onClick={press(m.label)}>
                  {m.label}<ChevronDown size={15} aria-hidden="true" />
                </button>
                <div id={`mega-${m.label}`} className="mega" hidden={open !== m.label}>
                  <div className="nb-wrap mega__in">
                    <ul className={m.links.length > 4 ? 'mega__links mega__links--wide' : 'mega__links'}>
                      {m.links.map(({ label, note, href, icon: Icon }) => (
                        <li key={label}><a href={href} onClick={close}><span className="mega__icon"><Icon size={20} aria-hidden="true" /></span><span><strong>{label}</strong><small>{note}</small></span></a></li>
                      ))}
                    </ul>
                    <div className="mega__aside">
                      <p><strong>{m.aside.title}</strong></p><p>{m.aside.text}</p>
                      <a href={m.aside.href} onClick={close}>{m.aside.cta}<ArrowRight size={16} aria-hidden="true" /></a>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="hd__drawerfoot">
            <a className="nb-btn nb-btn--line" href={app.loginUrl} onClick={close}>Log in</a>
            <a className="nb-btn nb-btn--navy" href={enquiry.pilot} onClick={close}>Request Pilot Access</a>
          </div>
        </nav>
        <div className="hd__auth">
          <a className="hd__login" href={app.loginUrl} onClick={close}>Log in</a>
          <a className="nb-btn nb-btn--navy hd__signup" href={app.signupUrl} onClick={close}>Sign up</a>
        </div>
      </div>
    </header>
    </>
  );
}
