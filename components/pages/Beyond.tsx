'use client';

import { legacy } from '@/lib/legacy';
import { ClosingBanner, SitePage } from '@/components/site/SiteChrome';

const j = legacy.journal;
const PAL = ['#23e4a1', '#9798fe', '#34bec5', '#FFE585'];

const extra = `
.bd-learn{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}
.bd-belief{display:flex;justify-content:space-between;align-items:baseline;gap:24px;padding:28px 0;border-top:1px solid rgba(255,255,255,0.1)}
.bd-belief:hover .bd-txt{color:var(--hc,#23e4a1)}
.bd-txt{margin:0;font-family:Syne,sans-serif;font-weight:800;font-size:44px;line-height:1.05;transition:color .3s ease}
.bd-out{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
@media (max-width:1000px){.bd-learn{grid-template-columns:repeat(2,minmax(0,1fr))}.bd-out{grid-template-columns:1fr}}
@media (max-width:760px){.bd-learn{grid-template-columns:1fr}.bd-txt{font-size:28px}}
`;

export default function BeyondPage() {
  return (
    <SitePage active="Beyond Design">
      <style dangerouslySetInnerHTML={{ __html: extra }} />

      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 72, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <h1 className="h1 otl otl-lavender">
          {j.hero.title1}
          <br />
          <span style={{ color: '#23e4a1' }}>{j.hero.title2}</span>
        </h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap', alignItems: 'flex-end', paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <p className="lead" style={{ maxWidth: 640 }}>
            <b style={{ color: '#f5f5ff' }}>{j.hero.body1}</b> {j.hero.body2}
          </p>
          <p style={{ margin: 0, fontSize: 15, color: '#818181' }}>{j.hero.caption}</p>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="card" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 20, padding: 'clamp(24px, 5vw, 48px)', background: '#1b1a1a' }}>
          <p className="eyebrow">01 · {j.shapes.title}</p>
          <p className="h2" style={{ textTransform: 'none' }}>{j.shapes.itemTitle}</p>
          <p className="lead" style={{ maxWidth: 760 }}>{j.shapes.itemBody}</p>
          <p style={{ margin: 0, fontSize: 18 }}>
            {j.shapes.itemFooterLead.replace(/,\s*$/, '')}, <span style={{ color: '#9798fe', fontWeight: 600 }}>{j.shapes.itemFooterAccent}</span>
          </p>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96, display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p className="eyebrow">02 · Learning</p>
          <h2 className="h2">{j.learning.title}</h2>
        </div>
        <div className="bd-learn">
          {j.learning.items.map((it, i) => (
            <div key={it.name} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 40, justifyContent: 'space-between', minHeight: 220, background: PAL[i % 4], color: '#0d0d0d', border: 0 }}>
              <span style={{ fontSize: 14, opacity: 0.7 }}>{String(i + 1).padStart(2, '0')}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <p className="h3" style={{ fontSize: 24 }}>{it.name}</p>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: 'rgba(13,13,13,0.75)' }}>{it.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p className="eyebrow">03 · Principles</p>
            <h2 className="h2">{j.howIThink.title}</h2>
          </div>
          <p className="body" style={{ maxWidth: 420 }}>{j.howIThink.caption}</p>
        </div>
        <div>
          {j.howIThink.beliefs.map((b, i) => (
            <div key={b} className="bd-belief">
              <p className="bd-txt" style={{ ['--hc' as string]: PAL[i % 4] }}>{b}</p>
              <span style={{ fontSize: 14, color: '#818181' }}>{String(i + 1).padStart(2, '0')}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="grid2">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16, background: '#9798fe', color: '#0d0d0d' }}>
            <p className="eyebrow" style={{ color: '#0d0d0d' }}>04 · {j.inProgress.title}</p>
            <p className="h2" style={{ fontSize: 'clamp(28px, 3.4vw, 44px)' }}>
              {j.inProgress.headline1}
              <br />
              {j.inProgress.headline2}
            </p>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {j.inProgress.items.map((it, i) => (
              <div key={it} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '18px 0', borderTop: i ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 999, border: `2px solid ${PAL[i % 4]}`, flexShrink: 0 }} />
                <span style={{ fontSize: 18 }}>{it}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="bd-out">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p className="eyebrow">05 · {j.outside.title}</p>
            <p className="lead">{j.outside.body}</p>
          </div>
          <p style={{ margin: 0, fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1, textTransform: 'uppercase' }}>
            {j.outside.line1} {j.outside.line2}
            <br />
            <span style={{ color: '#23e4a1' }}>
              {j.outside.line3} {j.outside.line4}
            </span>
          </p>
        </div>
      </section>

      <ClosingBanner line1="Good ideas deserve" line2="great execution." />
    </SitePage>
  );
}
