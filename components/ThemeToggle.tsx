'use client';
import { useEffect, useState } from 'react';

const os = () => matchMedia('(prefers-color-scheme: dark)');

/** Light/dark switch. Follows the system setting until clicked; the click is saved in localStorage (read before paint in app/layout.tsx). */
export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    setDark(t ? t === 'dark' : os().matches);
    // no saved choice yet: keep following the system when it changes
    const follow = (e: MediaQueryListEvent) => { if (!document.documentElement.dataset.theme) setDark(e.matches); };
    const mq = os(); mq.addEventListener('change', follow);
    return () => mq.removeEventListener('change', follow);
  }, []);
  /* Small screens: the floating buttons step aside while scrolling down and come back on scroll up (.ctl-hide in globals.css). */
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - last) < 8) return;
      document.documentElement.classList.toggle('ctl-hide', y > last && y > 40);
      last = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  if (dark === null) return null;
  const flip = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = dark ? 'light' : 'dark', d = document.documentElement;
    const apply = () => { d.dataset.theme = next; setDark(!dark); };
    try { localStorage.setItem('theme', next); } catch {}
    const r = e.currentTarget.getBoundingClientRect();
    d.style.setProperty('--tx', `${r.left + r.width / 2}px`);
    d.style.setProperty('--ty', `${r.top + r.height / 2}px`);
    const vt = (document as Document & { startViewTransition?: (cb: () => void) => unknown }).startViewTransition;
    if (vt && !matchMedia('(prefers-reduced-motion: reduce)').matches) vt.call(document, apply); else apply();
  };
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  return (
    <button id="ttog" type="button" onClick={flip} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {dark
          ? <><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>
          : <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />}
      </svg>
    </button>
  );
}
