'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/i18n';

type Variant = 'default' | 'hover' | 'open' | 'reveal';

/*
 * Custom cursor from the earlier site: a yellow dot that follows the mouse and a
 * soft yellow ring that trails it. Over links and buttons the ring grows; over a
 * project card or any home tile (except the social links) it fills and says "Open". Only on desktop with a fine pointer.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<Variant>('default');
  const [visible, setVisible] = useState(false);
  const it = useLang() === 'it';

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-cursor');
      return;
    }
    document.documentElement.classList.add('has-cursor');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx = -200, my = -200, rx = -200, ry = -200, raf = 0;

    const tick = () => {
      rx += (mx - rx) * (reduce ? 1 : 0.2);
      ry += (my - ry) * (reduce ? 1 : 0.2);
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      setVisible(true);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const own = t?.closest?.('[data-cursor]')?.getAttribute('data-cursor') as Variant | null;
      let v: Variant = 'default';
      if (own) v = own;
      else {
        const a = t?.closest?.('a, button, [role="button"], summary, label, select');
        if (a) {
          const href = a.getAttribute('href') || '';
          const homeTile = a.classList.contains('tile') && !a.classList.contains('social');
          v = homeTile || (/(^|#)\/work\/|\.dc\.html$/.test(href) && a.querySelector('img')) ? 'open' : 'hover';
        }
      }
      setVariant((p) => (p === v ? p : v));
    };
    const leave = () => setVisible(false);

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.documentElement.removeEventListener('mouseleave', leave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;
  const size = variant === 'open' ? 96 : variant === 'reveal' ? 88 : variant === 'hover' ? 56 : 36;

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        style={{
          position: 'fixed', left: 0, top: 0, zIndex: 9998, pointerEvents: 'none', borderRadius: 999,
          width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: variant === 'default' ? 'rgba(255,229,133,0.5)' : variant === 'hover' ? 'rgba(255,229,133,0.75)' : variant === 'reveal' ? 'transparent' : '#FFE585',
          border: variant === 'reveal' ? '1.5px solid #FFE585' : '0px solid transparent', boxSizing: 'border-box',
          opacity: visible ? 1 : 0,
          transition: 'width .25s cubic-bezier(.22,1,.36,1), height .25s cubic-bezier(.22,1,.36,1), background-color .2s ease, opacity .15s ease',
        }}
      >
        <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: variant === 'reveal' ? '#FFE585' : '#2e2e2e', letterSpacing: variant === 'reveal' ? '1.5px' : 0, fontSize: variant === 'reveal' ? 12 : 18, textTransform: variant === 'reveal' ? 'uppercase' : 'none', opacity: variant === 'open' || variant === 'reveal' ? 1 : 0, transform: `scale(${variant === 'open' || variant === 'reveal' ? 1 : 0.5})`, transition: 'opacity .16s ease, transform .16s ease' }}>
          {variant === 'reveal' ? (it ? 'Scopri' : 'Reveal') : it ? 'Apri' : 'Open'}
        </span>
      </div>
      <div
        ref={dot}
        aria-hidden="true"
        style={{
          position: 'fixed', left: 0, top: 0, zIndex: 9999, pointerEvents: 'none', width: 6, height: 6, borderRadius: 999,
          background: '#FFE585', opacity: visible && variant === 'default' ? 1 : 0, transition: 'opacity .18s ease',
        }}
      />
    </>
  );
}
