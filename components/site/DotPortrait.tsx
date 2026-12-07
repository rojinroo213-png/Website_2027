'use client';

import { useEffect, useRef } from 'react';
import { PORTRAIT_DOTS, PORTRAIT_RATIO } from '@/lib/portraitDots';

/*
 * The About portrait drawn in dots. The dots drift a little; under the pointer
 * they move away in a circle and show the real photo below. Touch works too.
 */

const ACCENTS = ['#23e4a1', '#9798fe', '#34bec5', '#FFE585'];
const RADIUS = 120; // reveal radius in CSS px, scaled down on small frames

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; c: number; s: number };

function decode(): { u: number; v: number; l: number }[] {
  const bin = atob(PORTRAIT_DOTS);
  const out: { u: number; v: number; l: number }[] = [];
  for (let i = 0; i + 5 <= bin.length; i += 5) {
    const u = bin.charCodeAt(i) | (bin.charCodeAt(i + 1) << 8);
    const v = bin.charCodeAt(i + 2) | (bin.charCodeAt(i + 3) << 8);
    out.push({ u: u / 65535, v: v / 65535, l: bin.charCodeAt(i + 4) });
  }
  return out;
}

export default function DotPortrait({ photo, alt, reveal: withReveal = true, align = 'center' }: { photo?: string; alt: string; reveal?: boolean; align?: 'center' | 'right' }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reveal = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = wrap.current, cv = canvas.current;
    const img = reveal.current ?? document.createElement('img');
    if (!el || !cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const src = decode();
    // Colour buckets: 12 greys plus the 4 accent colours.
    const palette: string[] = [];
    for (let k = 0; k < 12; k++) {
      const g = Math.round(46 + Math.pow(k / 11, 0.85) * (250 - 46));
      palette.push(`rgb(${g},${g},${g})`);
    }
    palette.push(...ACCENTS);

    let dots: Dot[] = [];
    let W = 0, H = 0, dpr = 1, R = RADIUS;
    const mouse = { x: -9999, y: -9999, on: false, r: 0 };
    let raf = 0, visible = false;

    const layout = () => {
      const box = el.getBoundingClientRect();
      W = box.width; H = box.height; dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = withReveal ? Math.max(70, Math.min(RADIUS, W * 0.28)) : Math.max(40, Math.min(70, W * 0.12));
      // Fit the portrait (4:5) inside the frame.
      let pw = W, ph = W / PORTRAIT_RATIO;
      if (ph > H) { ph = H; pw = H * PORTRAIT_RATIO; }
      const ox = align === 'right' ? W - pw : (W - pw) / 2, oy = H - ph;
      img.style.left = ox + 'px'; img.style.top = oy + 'px'; img.style.width = pw + 'px'; img.style.height = ph + 'px';
      const size = Math.max(1.1, Math.min(2, pw / 280));
      const old = dots;
      dots = src.map((d, i) => {
        const hx = ox + d.u * pw, hy = oy + d.v * ph;
        const accent = i % 71 === 0;
        const c = accent ? 12 + (i % 4) : Math.min(11, Math.floor((d.l / 256) * 12));
        const prev = old[i];
        const start = prev ? { x: prev.x, y: prev.y } : reduce ? { x: hx, y: hy } : { x: hx + (Math.random() - 0.5) * W * 1.4, y: hy + (Math.random() - 0.5) * H * 1.4 };
        return { hx, hy, x: start.x, y: start.y, vx: 0, vy: 0, c, s: accent ? size * 1.5 : size * (0.75 + (d.l / 255) * 0.5) };
      });
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const tx = mouse.x, ty = mouse.y;
      mouse.r += ((mouse.on ? R : 0) - mouse.r) * 0.18;
      const rr = mouse.r, rr2 = rr * rr;
      const buckets: number[][] = palette.map(() => []);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let gx = d.hx, gy = d.hy;
        if (!reduce) {
          gx += Math.sin(t * 0.0011 + i * 0.37) * 0.9;
          gy += Math.cos(t * 0.0013 + i * 0.53) * 0.9;
        }
        if (rr > 1) {
          const dx = d.hx - tx, dy = d.hy - ty, q = dx * dx + dy * dy;
          if (q < rr2) {
            const dist = Math.sqrt(q) || 0.01;
            const push = rr + 6 + (rr - dist) * 0.25;
            gx = tx + (dx / dist) * push;
            gy = ty + (dy / dist) * push;
          }
        }
        d.vx = (d.vx + (gx - d.x) * (reduce ? 1 : 0.07)) * (reduce ? 0 : 0.8);
        d.vy = (d.vy + (gy - d.y) * (reduce ? 1 : 0.07)) * (reduce ? 0 : 0.8);
        d.x += reduce ? gx - d.x : d.vx;
        d.y += reduce ? gy - d.y : d.vy;
        buckets[d.c].push(i);
      }
      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b];
        if (!list.length) continue;
        ctx.fillStyle = palette[b];
        for (const i of list) {
          const d = dots[i];
          ctx.fillRect(d.x - d.s / 2, d.y - d.s / 2, d.s, d.s);
        }
      }
      img.style.setProperty('--mx', tx + 'px');
      img.style.setProperty('--my', ty + 'px');
      img.style.setProperty('--mr', Math.max(0, rr - 4) + 'px');
    };

    const loop = (t: number) => {
      draw(t);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const run = () => { if (!raf && visible) raf = requestAnimationFrame(loop); };

    layout();
    const ro = new ResizeObserver(() => { layout(); if (!visible) draw(0); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    }, { threshold: 0.05 });
    io.observe(el);

    const pos = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      // The photo position is relative to the image box; the image starts at the frame's left/top offsets.
      mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; mouse.on = true;
      img.style.setProperty('--ox', img.offsetLeft + 'px');
      img.style.setProperty('--oy', img.offsetTop + 'px');
    };
    const out = () => { mouse.on = false; };
    el.addEventListener('pointermove', pos);
    el.addEventListener('pointerdown', pos);
    el.addEventListener('pointerleave', out);
    el.addEventListener('pointercancel', out);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      el.removeEventListener('pointermove', pos);
      el.removeEventListener('pointerdown', pos);
      el.removeEventListener('pointerleave', out);
      el.removeEventListener('pointercancel', out);
    };
  }, [withReveal, align]);

  return (
    <div ref={wrap} data-cursor={withReveal ? 'reveal' : undefined} className="dot-portrait" role={withReveal ? undefined : 'img'} aria-label={withReveal ? undefined : alt} style={{ position: 'relative', width: '100%', height: '100%', touchAction: 'pan-y' }}>
      {withReveal && photo && <img
        ref={reveal}
        src={photo}
        alt={alt}
        draggable={false}
        style={{
          position: 'absolute', objectFit: 'contain', pointerEvents: 'none', userSelect: 'none',
          WebkitMaskImage: 'radial-gradient(circle var(--mr, 0px) at calc(var(--mx, -999px) - var(--ox, 0px)) calc(var(--my, -999px) - var(--oy, 0px)), #000 98%, transparent 100%)',
          maskImage: 'radial-gradient(circle var(--mr, 0px) at calc(var(--mx, -999px) - var(--ox, 0px)) calc(var(--my, -999px) - var(--oy, 0px)), #000 98%, transparent 100%)',
        }}
      />}
      <canvas ref={canvas} aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'block' }} />
    </div>
  );
}
