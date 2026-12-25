'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { nav, routes, enquiry } from '../config/site';

export function SiteHeader({ path = '/' }: { path?: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) { setOpen(null); setMenu(false); }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const trigger = ref.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]');
      setOpen(null); setMenu(false); trigger?.focus();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, []);

  const close = () => { setOpen(null); setMenu(false); };

  return (
    <header className="nb-header" ref={ref}>
      <a className="nb-skip" href="#main">Skip to content</a>
      <div className="nb-wrap nb-header__row">
        <a className="nb-brand" href={routes.home}>
          <span className="nb-brand__mark" aria-hidden="true">N</span>
          <span><strong>NEXA Books</strong><small>by NEXA Advisory</small></span>
        </a>

        <button type="button" className="nb-menubtn" aria-label="Menu" aria-expanded={menu} aria-controls="nb-nav"
          onClick={() => { setMenu(!menu); setOpen(null); }}>
          {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}<span className="nb-menubtn__text">Menu</span>
        </button>

        <nav id="nb-nav" className={`nb-nav${menu ? ' is-open' : ''}`} aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.label}
                onBlur={(e) => {
                  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node))
                    setOpen((o) => (o === item.label ? null : o));
                }}>
                {item.children ? (
                  <>
                    <button type="button" className="nb-navlink" aria-expanded={open === item.label}
                      aria-controls={`nb-sub-${item.label}`}
                      onClick={() => setOpen(open === item.label ? null : item.label)}>
                      {item.label}<ChevronDown size={16} aria-hidden="true" />
                    </button>
                    <ul id={`nb-sub-${item.label}`} className="nb-sub" hidden={open !== item.label}>
                      {item.children.map((c) => (
                        <li key={c.label}><a href={c.href} onClick={close}><span>{c.label}</span><small>{c.note}</small></a></li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a className="nb-navlink" href={item.href} onClick={close} aria-current={path === item.href ? 'page' : undefined}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <a className="nb-btn nb-btn--navy nb-header__cta" href={enquiry.pilot}>Request Pilot Access</a>
      </div>
    </header>
  );
}
