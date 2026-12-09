'use client';

import { useEffect, useRef } from 'react';
import { PORTRAIT_COLS, PORTRAIT_DOTS_URL, PORTRAIT_RATIO, PORTRAIT_ROWS } from '@/lib/portraitDots';

/*
 * The portrait drawn as a grid of small glowing pixels in a mint green ramp, with
 * horizontal glitch streaks at the edges and loose pixels drifting around it.
 * Under the pointer the pixels move away in a circle and show the real photo
 * (when reveal is on). Touch works too. Plain canvas 2D, no WebGL.
 */

const RADIUS = 120;

// Brightness ramp: deep green to mint to near white.
const RAMP: [number, number][] = [
  [0, 0x07291f],
  [0.35, 0x0f7d59],
  [0.65, 0x23e4a1],
  [1, 0xe9fff6],
];
function ramp(t: number): string {
  for (let i = 1; i < RAMP.length; i++) {
    if (t <= RAMP[i][0]) {
      const [t0, c0] = RAMP[i - 1], [t1, c1] = RAMP[i];
      const k = (t - t0) / (t1 - t0);
      const ch = (s: number) => Math.round(((c0 >> s) & 255) + (((c1 >> s) & 255) - ((c0 >> s) & 255)) * k);
      return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
    }
  }
  return '#e9fff6';
}

type Px = { row: number; hx: number; hy: number; x: number; y: number; vx: number; vy: number; b: number };

type Dot = { col: number; row: number; l: number };
let dotsPromise: Promise<Dot[]> | null = null;

/** The pixel cells, fetched once and shared by every portrait on the page. */
function loadDots(): Promise<Dot[]> {
  dotsPromise ??= fetch(PORTRAIT_DOTS_URL)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
    .then((buf) => {
      const b = new Uint8Array(buf);
      const out: Dot[] = [];
      for (let i = 0; i + 3 <= b.length; i += 3) out.push({ col: b[i], row: b[i + 1], l: b[i + 2] });
      return out;
    })
    .catch((e) => {
      dotsPromise = null;
      throw e;
    });
  return dotsPromise;
}

// Small deterministic noise.
function hash(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

export default function DotPortrait({ photo, alt, reveal: withReveal = true, align = 'center' }: { photo?: string; alt: string; reveal?: boolean; align?: 'center' | 'right' }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reveal = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let dead = false;
    const setup = (src: Dot[]): (() => void) | undefined => {
      const el = wrap.current, cv = canvas.current;
      const img = reveal.current ?? document.createElement('img');
      if (!el || !cv) return;
      const ctx = cv.getContext('2d');
      if (!ctx) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const LEVELS = 14;
      const palette = Array.from({ length: LEVELS }, (_, k) => ramp(k / (LEVELS - 1)));

      // Left and right edge of the figure on each row, for the streaks.
      const rowMin: number[] = new Array(PORTRAIT_ROWS).fill(999);
      const rowMax: number[] = new Array(PORTRAIT_ROWS).fill(-1);
      for (const d of src) {
        if (d.col < rowMin[d.row]) rowMin[d.row] = d.col;
        if (d.col > rowMax[d.row]) rowMax[d.row] = d.col;
      }

      let px: Px[] = [];
      let W = 0, H = 0, dpr = 1, R = RADIUS, cell = 2, ox = 0, oy = 0;
      const mouse = { x: -9999, y: -9999, on: false, r: 0 };
      let raf = 0, visible = false;
      const motes = Array.from({ length: 140 }, (_, i) => ({ u: hash(i + 1), v: hash(i + 77), s: 0.6 + hash(i + 9) * 1.4, sp: 0.15 + hash(i + 3) * 0.5, a: 0.15 + hash(i + 5) * 0.5 }));

      const layout = () => {
        const box = el.getBoundingClientRect();
        W = box.width; H = box.height; dpr = Math.min(window.devicePixelRatio || 1, 2);
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        cv.style.width = W + 'px'; cv.style.height = H + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        R = withReveal ? Math.max(70, Math.min(RADIUS, W * 0.28)) : Math.max(40, Math.min(70, W * 0.12));
        let pw = W, ph = W / PORTRAIT_RATIO;
        if (ph > H) { ph = H; pw = H * PORTRAIT_RATIO; }
        ox = align === 'right' ? W - pw : (W - pw) / 2; oy = H - ph;
        cell = pw / PORTRAIT_COLS;
        img.style.left = ox + 'px'; img.style.top = oy + 'px'; img.style.width = pw + 'px'; img.style.height = ph + 'px';
        const old = px;
        px = src.map((d, i) => {
          const hx = ox + (d.col + 0.5) * cell, hy = oy + (d.row + 0.5) * cell;
          const prev = old[i];
          const sx = prev ? prev.x : reduce ? hx : hx + (hash(i) - 0.5) * W * 0.9;
          const sy = prev ? prev.y : reduce ? hy : hy + (hash(i + 0.5) - 0.5) * 60;
          return { row: d.row, hx, hy, x: sx, y: sy, vx: 0, vy: 0, b: Math.min(LEVELS - 1, Math.floor((d.l / 256) * LEVELS)) };
        });
      };

      const draw = (t: number) => {
        ctx.clearRect(0, 0, W, H);
        const tx = mouse.x, ty = mouse.y;
        mouse.r += ((mouse.on ? R : 0) - mouse.r) * 0.18;
        const rr = mouse.r, rr2 = rr * rr;

        // Glitch bands: every ~1.4 s a few row bands jump sideways for a moment.
        const slot = Math.floor(t / 1400), phase = (t % 1400) / 1400;
        const bands: [number, number, number][] = [];
        if (!reduce && phase < 0.12) {
          for (let k = 0; k < 3; k++) {
            const r0 = Math.floor(hash(slot * 7 + k) * PORTRAIT_ROWS);
            bands.push([r0, r0 + 2 + Math.floor(hash(slot * 11 + k) * 6), (hash(slot * 13 + k) - 0.5) * cell * 14]);
          }
        }
        const shift = (row: number) => {
          for (const [a, b, s] of bands) if (row >= a && row < b) return s;
          return 0;
        };

        // Floating motes.
        if (!reduce) {
          ctx.fillStyle = '#23e4a1';
          for (const m of motes) {
            const y = (((m.v * H - t * 0.02 * m.sp) % H) + H) % H;
            ctx.globalAlpha = m.a * (0.5 + 0.5 * Math.sin(t * 0.002 + m.u * 6));
            ctx.fillRect(m.u * W, y, m.s, m.s);
          }
          ctx.globalAlpha = 1;
        }

        // Streaks: thin horizontal lines leaving the left and right edges.
        const sslot = reduce ? 0 : Math.floor(t / 180);
        for (let row = 0; row < PORTRAIT_ROWS; row++) {
          if (rowMax[row] < 0) continue;
          const h1 = hash(row * 3.1 + sslot * 0.37);
          if (h1 > 0.09) continue;
          const left = h1 < 0.06;
          const len = (12 + hash(row + sslot) * 90) * (cell / 2.4);
          const y = oy + (row + 0.5) * cell;
          const x0 = left ? ox + rowMin[row] * cell - len : ox + (rowMax[row] + 1) * cell;
          const g = ctx.createLinearGradient(x0, 0, x0 + len, 0);
          g.addColorStop(left ? 0 : 1, 'rgba(35,228,161,0)');
          g.addColorStop(left ? 1 : 0, 'rgba(35,228,161,0.55)');
          ctx.fillStyle = g;
          ctx.fillRect(x0, y - cell * 0.2, len, Math.max(0.8, cell * 0.4));
        }

        // Pixels, batched by brightness.
        const buckets: number[][] = palette.map(() => []);
        const k = reduce ? 1 : 0.08, damp = reduce ? 0 : 0.8;
        for (let i = 0; i < px.length; i++) {
          const d = px[i];
          let gx = d.hx, gy = d.hy;
          if (rr > 1) {
            const dx = d.hx - tx, dy = d.hy - ty, q = dx * dx + dy * dy;
            if (q < rr2) {
              const dist = Math.sqrt(q) || 0.01;
              const push = rr + 4 + (rr - dist) * 0.3;
              gx = tx + (dx / dist) * push;
              gy = ty + (dy / dist) * push;
            }
          }
          d.vx = (d.vx + (gx - d.x) * k) * damp;
          d.vy = (d.vy + (gy - d.y) * k) * damp;
          d.x += reduce ? gx - d.x : d.vx;
          d.y += reduce ? gy - d.y : d.vy;
          buckets[d.b].push(i);
        }
        const size = Math.max(1, cell * 0.78);
        const flick = Math.floor(t / 90);
        for (let b = 0; b < buckets.length; b++) {
          const list = buckets[b];
          if (!list.length) continue;
          ctx.fillStyle = palette[b];
          for (const i of list) {
            const d = px[i];
            if (!reduce && b > 4 && hash(i + flick) < 0.005) continue; // scanline flicker
            ctx.fillRect(d.x - size / 2 + shift(d.row), d.y - size / 2, size, size);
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
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { threshold: 0.05 });
      io.observe(el);

      const pos = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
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
    };
    loadDots()
      .then((src) => {
        if (!dead) stop = setup(src);
      })
      .catch(() => {});
    return () => {
      dead = true;
      stop?.();
    };
  }, [withReveal, align]);

  return (
    <div ref={wrap} data-cursor={withReveal ? 'reveal' : undefined} className="dot-portrait" role={withReveal ? undefined : 'img'} aria-label={withReveal ? undefined : alt} style={{ position: 'relative', width: '100%', height: '100%', touchAction: 'pan-y' }}>
      {withReveal && photo && (
        <img
          ref={reveal}
          src={photo}
          alt={alt}
          draggable={false}
          style={{
            position: 'absolute', objectFit: 'contain', pointerEvents: 'none', userSelect: 'none',
            WebkitMaskImage: 'radial-gradient(circle var(--mr, 0px) at calc(var(--mx, -999px) - var(--ox, 0px)) calc(var(--my, -999px) - var(--oy, 0px)), #000 98%, transparent 100%)',
            maskImage: 'radial-gradient(circle var(--mr, 0px) at calc(var(--mx, -999px) - var(--ox, 0px)) calc(var(--my, -999px) - var(--oy, 0px)), #000 98%, transparent 100%)',
          }}
        />
      )}
      <canvas ref={canvas} aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'block', filter: 'drop-shadow(0 0 6px rgba(35,228,161,0.4))' }} />
    </div>
  );
}
