import { useCallback, useEffect, useState } from 'react';

const PREVIEW = import.meta.env.MODE === 'preview';
const read = () => (PREVIEW ? `/${location.hash.replace(/^#/, '')}` : location.pathname + location.hash);
const split = (to: string) => { const [path, anchor] = to.split('#'); return { path: path || '/', anchor }; };

/** Small router: real paths in production, plain #page names in the single-file preview. */
export function useRoute() {
  const [route, setRoute] = useState(() => split(read()));
  const [tick, setTick] = useState(0);

  const go = useCallback((to: string) => {
    try { history.pushState(null, '', PREVIEW ? `#${split(to).path.slice(1)}` : to); } catch { /* sandboxed frame */ }
    setRoute(split(to)); setTick((t) => t + 1);
  }, []);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = (e.target as Element).closest('a')?.getAttribute('href');
      if (!href) return;
      if (href.startsWith('/') && !href.startsWith('//')) { e.preventDefault(); go(href); }
      else if (href.startsWith('#')) {
        const el = document.getElementById(href.slice(1));
        if (!el) return;
        e.preventDefault(); el.scrollIntoView(); el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
      }
    };
    const pop = () => { setRoute(split(read())); setTick((t) => t + 1); };
    document.addEventListener('click', click);
    window.addEventListener('popstate', pop);
    return () => { document.removeEventListener('click', click); window.removeEventListener('popstate', pop); };
  }, [go]);

  return { ...route, tick };
}
