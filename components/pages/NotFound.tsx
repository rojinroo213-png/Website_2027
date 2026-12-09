'use client';

import Link from 'next/link';
import { useT } from '@/lib/i18n';

/*
 * 404: the number is drawn in the same mint pixels as the portrait.
 * A few pixels have fallen out of the grid and lie at the bottom.
 */

// 5 x 7 pixel glyphs.
const GLYPH: Record<string, string[]> = {
  '4': ['10001', '10001', '10001', '11111', '00001', '00001', '00001'],
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
};
// Pixels that fell out: [glyph index, row, col].
const FALLEN = new Set(['0-3-0', '1-0-2', '1-5-4', '2-6-4', '2-2-0']);

const css = `
.nf{min-height:100vh;box-sizing:border-box;padding:140px 24px 80px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;background:#0d0d0d;color:#f5f5ff;font-family:Inter,Arial,sans-serif;text-align:center}
.nf-art{--px:clamp(10px,2.6vw,30px);position:relative;display:flex;gap:clamp(14px,3vw,36px);padding-bottom:calc(var(--px) + 12px)}
.nf-g{display:grid;grid-template-columns:repeat(5,var(--px));grid-auto-rows:var(--px);gap:calc(var(--px)*.18)}
.nf-p{border-radius:2px;background:transparent}
.nf-p.on{background:#23e4a1;box-shadow:0 0 calc(var(--px)*.6) rgba(35,228,161,.55);animation:nf-glow 3.2s ease-in-out infinite}
.nf-p.gone{outline:1px dashed rgba(35,228,161,.35);outline-offset:-1px}
.nf-floor{position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,transparent,rgba(35,228,161,.35),transparent)}
.nf-drop{position:absolute;bottom:2px;width:var(--px);height:var(--px);border-radius:2px;background:#23e4a1;opacity:.85;box-shadow:0 0 12px rgba(35,228,161,.5);animation:nf-fall 1.1s cubic-bezier(.5,0,.75,0) both}
.nf h1{margin:0;font-family:Syne,sans-serif;font-weight:800;font-size:clamp(28px,4vw,52px);line-height:1.05;text-transform:uppercase}
.nf p{margin:0;max-width:520px;font-size:17px;line-height:1.55;color:#cfcfcf}
.nf-links{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.nf-links a{display:inline-flex;align-items:center;height:48px;padding:0 24px;border-radius:999px;border:1px solid rgba(255,255,255,.18);color:#f5f5ff;text-decoration:none;font-size:15px;font-weight:500}
.nf-links a:hover{border-color:#23e4a1;color:#23e4a1}
.nf-links a.main{background:#23e4a1;border-color:#23e4a1;color:#0d0d0d}
.nf-links a.main:hover{background:#9798fe;border-color:#9798fe;color:#0d0d0d}
@keyframes nf-glow{50%{box-shadow:0 0 calc(var(--px)*1.1) rgba(35,228,161,.8)}}
@keyframes nf-fall{from{transform:translateY(calc(var(--from) * -1));opacity:1}to{transform:none;opacity:.85}}
@media (prefers-reduced-motion:reduce){.nf-p.on,.nf-drop{animation:none}}
`;

export default function NotFoundView() {
  const t = useT();
  const digits = ['4', '0', '4'];
  return (
    <main className="nf">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="nf-art" aria-hidden="true">
        {digits.map((d, gi) => (
          <div className="nf-g" key={gi}>
            {GLYPH[d].flatMap((row, r) =>
              row.split('').map((v, c) => {
                const gone = v === '1' && FALLEN.has(`${gi}-${r}-${c}`);
                return <span key={`${r}-${c}`} className={`nf-p${v === '1' ? (gone ? ' gone' : ' on') : ''}`} style={{ animationDelay: `${((r * 5 + c) % 9) * 0.2}s` }} />;
              }),
            )}
          </div>
        ))}
        {[8, 23, 41, 63, 88].map((left, i) => (
          <span key={i} className="nf-drop" style={{ left: `${left}%`, ['--from' as string]: `${120 + i * 40}px`, animationDelay: `${0.3 + i * 0.15}s` }} />
        ))}
        <span className="nf-floor" />
      </div>
      <h1>{t('This page fell off the grid')}</h1>
      <p>{t('The link is broken or the page has moved. The work is still here: start from the home page, open the portfolio or write to me.')}</p>
      <nav className="nf-links" aria-label={t('Useful pages')}>
        <Link className="main" href="/">{t('Back to home')}</Link>
        <Link href="/portfolio">{t('Portfolio')}</Link>
        <Link href="/about">{t('About')}</Link>
        <Link href="/contact">{t('Contact')}</Link>
      </nav>
    </main>
  );
}
