'use client';
import { useEffect, useRef, useState } from 'react';

const links = [['work', 'Work', ''], ['skills', 'Skills', ''], ['about', 'About', ''], ['training', 'Certification', 'Certs'], ['contact', 'Contact', '']];

/** Main menu: stays at the top, and a marker slides to the section on screen. Steps aside on phones while reading down (.ctl-hide). */
export default function Nav() {
  const [cur, setCur] = useState('');
  const list = useRef<HTMLUListElement>(null), mark = useRef<HTMLElement>(null);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      let id = '';
      for (const [l] of links) { const r = document.getElementById(l)?.getBoundingClientRect(); if (r && r.top < innerHeight * 0.45 && r.bottom > innerHeight * 0.45) id = l; }
      setCur(id);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    addEventListener('scroll', on, { passive: true }); read();
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    const place = () => {
      const m = mark.current!, a = list.current!.querySelector<HTMLElement>(`a[href="#${cur}"]`);
      m.style.opacity = a ? '1' : '0';
      if (a) { m.style.width = `${a.offsetWidth}px`; m.style.transform = `translateX(${a.parentElement!.offsetLeft}px)`; }
    };
    place(); addEventListener('resize', place); document.fonts?.ready.then(place);
    return () => removeEventListener('resize', place);
  }, [cur]);

  return (
    <nav className="topnav" aria-label="Main">
      <div><i ref={mark} aria-hidden="true" />
        <ul ref={list}>{links.map(([id, l, sh]) => <li key={id}><a href={`#${id}`} aria-current={cur === id ? 'true' : undefined}>{sh ? <><span className="full">{l}</span><span className="short">{sh}</span></> : l}</a></li>)}</ul>
      </div>
    </nav>
  );
}
