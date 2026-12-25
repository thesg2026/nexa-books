import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';

export const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fades content up when it enters the screen. Content is never hidden if motion is reduced. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'wait' | 'in'>(() => (reducedMotion() || !('IntersectionObserver' in window) ? 'idle' : 'wait'));
  useEffect(() => {
    if (state !== 'wait' || !ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setState('in'); io.disconnect(); } }, { rootMargin: '0px 0px -40px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [state]);
  return <div ref={ref} className={`rv rv--${state} ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties}>{children}</div>;
}

export function CountUp({ value, prefix = '' }: { value: number; prefix?: string }) {
  const [n, setN] = useState(() => (reducedMotion() ? value : 0));
  const from = useRef(n);
  useEffect(() => {
    if (reducedMotion()) { setN(value); return; }
    let raf = 0; const start = performance.now(); const a = from.current;
    const step = (t: number) => {
      const p = Math.min((t - start) / 900, 1);
      const next = Math.round(a + (value - a) * (1 - Math.pow(1 - p, 3)));
      from.current = next; setN(next);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  const text = (v: number) => `${prefix}${v.toLocaleString('en-IN')}`;
  return <span><span aria-hidden="true">{text(n)}</span><span className="sr-only">{text(value)}</span></span>;
}
