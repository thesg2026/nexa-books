'use client';
import { useEffect } from 'react';
import { useRoute } from './lib/router';
import { routes } from './config/site';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { Floating } from './components/Floating';
import { ScrollProgress } from './components/Extras';
import { reducedMotion } from './lib/motion';
import { Home } from './pages/Home';
import { Features } from './pages/Features';
import { Industries } from './pages/Industries';
import { Preview } from './pages/Preview';
import { Pricing } from './pages/Pricing';
import { Account } from './pages/Account';
import { Resources, Faqs, Why, About, Contact } from './pages/Info';

const titles: Record<string, string> = {
  [routes.home]: 'Accounting software for Nepal', [routes.features]: 'Features', [routes.industries]: 'Industries', [routes.preview]: 'Product Preview',
  [routes.pricing]: 'Pricing', [routes.resources]: 'Resources', [routes.faqs]: 'FAQs', [routes.why]: 'Why NEXA Books', [routes.about]: 'About', [routes.contact]: 'Contact', [routes.login]: 'Log in', [routes.signup]: 'Sign up',
};

export default function App() {
  const { path, anchor, tick } = useRoute();

  useEffect(() => {
    document.title = `${titles[path] ?? 'Page not found'} | NEXA Books`;
    if (!tick && !anchor) return;
    requestAnimationFrame(() => {
      const el = anchor ? document.getElementById(anchor) : null;
      if (el) el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      if (tick && !document.querySelector('.chat')) { const t = document.getElementById('main'); t?.focus({ preventScroll: true }); }
    });
  }, [path, anchor, tick]);

  const page = {
    [routes.home]: <Home />, [routes.features]: <Features />, [routes.industries]: <Industries anchor={anchor} tick={tick} />, [routes.preview]: <Preview />,
    [routes.pricing]: <Pricing />, [routes.resources]: <Resources />, [routes.faqs]: <Faqs />, [routes.why]: <Why />, [routes.about]: <About />, [routes.contact]: <Contact />,
    [routes.login]: <Account mode="login" />, [routes.signup]: <Account mode="signup" />,
  }[path] ?? <div className="sec"><div className="nb-wrap"><h2>Page not found</h2><p><a href={routes.home}>Go to the homepage</a></p></div></div>;

  return (
    <>
      <SiteHeader path={path} />
      <ScrollProgress />
      <main id="main" tabIndex={-1} key={path} className="page">{page}</main>
      <SiteFooter />
      <Floating tick={tick} />
    </>
  );
}
