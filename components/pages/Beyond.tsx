'use client';

import { useLegacy } from '@/lib/legacy';
import { useT } from '@/lib/i18n';
import { ClosingBanner, SitePage, tint } from '@/components/site/SiteChrome';

const PAL = ['#23e4a1', '#9798fe', '#34bec5', '#FFE585'];

const extra = `
.bd-sec{position:relative;padding-top:64px;padding-bottom:96px}
.bd-ghost{font-family:Syne,sans-serif;font-weight:800;line-height:.8;font-size:clamp(120px,16vw,240px);user-select:none;pointer-events:none;
  color:#0d0d0d;-webkit-text-fill-color:#0d0d0d;-webkit-text-stroke-width:4px;-webkit-text-stroke-color:rgba(151,152,254,0.28);paint-order:stroke fill;letter-spacing:0.02em}
.bd-label{margin:0;font-family:Syne,sans-serif;font-weight:700;font-size:clamp(22px,2.6vw,34px);text-transform:uppercase;letter-spacing:3px;color:#9798fe}

/* 01 */
.bd-shape{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;max-width:1100px;margin-left:auto}
.bd-big{margin:0;font-family:Syne,sans-serif;font-weight:800;font-size:clamp(40px,6.4vw,96px);line-height:.98;letter-spacing:-0.01em}
.bd-big s{text-decoration:none;position:relative;color:rgba(245,245,255,0.35)}
.bd-big s::after{content:'';position:absolute;left:-2%;right:-2%;top:52%;height:.09em;background:#9798fe;transform:rotate(-4deg)}

/* 02 */
.bd-learn{display:flex;flex-wrap:wrap;gap:14px}
.bd-learn .card{flex:1 1 auto;min-width:min(100%,220px);display:flex;flex-direction:column;gap:10px;padding:22px 24px}
.bd-learn .n{font-size:13px;font-weight:600}
.bd-learn .nm{margin:0;font-family:Syne,sans-serif;font-weight:800;font-size:clamp(20px,1.9vw,26px);line-height:1.1}
.bd-learn .cp{margin:0;font-size:15px;line-height:1.5;color:#cdcecd}

/* 03 principles: a staircase of outlined lines that fill on hover */
.bd-pr{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:clamp(24px,5vw,72px);align-items:start}
.bd-steps{display:flex;flex-direction:column}
.bd-step{display:flex;align-items:baseline;gap:18px;padding:18px 0;border-bottom:1px solid rgba(255,255,255,0.08);margin-left:calc(var(--i) * clamp(0px,2vw,32px));transition:margin-left .5s cubic-bezier(.22,1,.36,1)}
.bd-step:first-child{border-top:1px solid rgba(255,255,255,0.08)}
.bd-step{padding-right:12px}
.bd-step .tx{min-width:0;flex:1}
.bd-step .no{font-size:13px;font-weight:600;color:var(--c);min-width:26px}
.bd-step .tx{margin:0;font-family:Syne,sans-serif;font-weight:800;font-size:clamp(24px,2.9vw,44px);line-height:1.06;letter-spacing:0.01em;
  color:#0d0d0d;-webkit-text-fill-color:#0d0d0d;-webkit-text-stroke-width:3px;-webkit-text-stroke-color:rgba(245,245,255,0.7);paint-order:stroke fill;
  transition:-webkit-text-fill-color .3s ease,-webkit-text-stroke-color .3s ease}
.bd-step:hover{margin-left:0}
.bd-step:hover .tx{-webkit-text-fill-color:var(--c);-webkit-text-stroke-color:var(--c)}

/* 04 */
.bd-prog{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:24px;align-items:stretch}
.bd-prog .h{margin:0;font-family:Syne,sans-serif;font-weight:800;font-size:clamp(32px,4.2vw,60px);line-height:1;text-transform:uppercase}
.bd-prog .h span{display:block;color:#181820;-webkit-text-fill-color:#181820;-webkit-text-stroke-width:3px;-webkit-text-stroke-color:#9798fe;paint-order:stroke fill}
.bd-prog li{display:flex;gap:14px;align-items:center;padding:16px 0;border-top:1px dashed rgba(245,245,255,0.16);font-size:17px}
.bd-prog li:first-child{border-top:0}

/* 05 outside the screen */
.bd-out{background:rgba(151,152,254,0.08);border-top:1px solid rgba(151,152,254,0.18);border-bottom:1px solid rgba(151,152,254,0.18)}
.bd-out .bd-ghost{color:#181820;-webkit-text-fill-color:#181820}
.bd-out .in{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(24px,5vw,72px);align-items:center}
.bd-life{writing-mode:vertical-rl;transform:rotate(180deg);font-family:Syne,sans-serif;font-weight:800;font-size:clamp(110px,12vw,176px);line-height:.8;letter-spacing:0.02em;user-select:none;
  color:#181820;-webkit-text-fill-color:#181820;-webkit-text-stroke-width:4px;-webkit-text-stroke-color:rgba(151,152,254,0.45);paint-order:stroke fill}
.bd-body{margin:0 0 40px;font-weight:700;font-size:clamp(17px,1.7vw,24px);line-height:1.4;letter-spacing:-0.5px;color:rgba(240,240,255,0.55);max-width:760px}
.bd-stack{margin:0;padding-top:36px;border-top:1px solid rgba(255,255,255,0.08);font-family:Syne,sans-serif;font-weight:800;font-size:clamp(38px,6.4vw,96px);line-height:1.02;letter-spacing:-0.01em}
.bd-stack span{display:block}

@media (max-width:900px){
.bd-pr,.bd-prog,.bd-out .in{grid-template-columns:minmax(0,1fr)}
.bd-step{margin-left:0}
.bd-ghost{font-size:110px}
.bd-life{writing-mode:horizontal-tb;transform:none;font-size:88px}
}
`;

function Head({ n, label, id }: { n: string; label: string; id: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, marginBottom: 36, flexWrap: 'wrap' }}>
      <span className="bd-ghost" aria-hidden="true">{n}</span>
      <h2 id={id} className="bd-label" style={{ paddingBottom: 10 }}>{label}</h2>
    </div>
  );
}

export default function BeyondPage() {
  const j = useLegacy().journal;
  const t = useT();
  const outLines = [
    { t: j.outside.line1, c: 'rgba(240,240,255,0.15)' },
    { t: j.outside.line2, c: 'rgba(240,240,255,0.4)' },
    { t: j.outside.line3, c: '#f0f0ff' },
    { t: j.outside.line4, c: '#23e4a1' },
  ];
  const [fig1, fig2 = ''] = j.shapes.itemTitle.split('Figma');
  return (
    <SitePage active="Beyond Design">
      <style dangerouslySetInnerHTML={{ __html: extra }} />

      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <h1 className="h1 otl otl-lavender">
          {j.hero.title1}
          <br />
          <span style={{ color: '#9798fe' }}>{j.hero.title2}</span>
        </h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap', alignItems: 'flex-end', paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <p className="lead" style={{ maxWidth: 640 }}>
            <b style={{ color: '#f5f5ff' }}>{j.hero.body1}</b> {j.hero.body2}
          </p>
          <p style={{ margin: 0, fontSize: 15, color: '#818181' }}>{j.hero.caption}</p>
        </div>
      </section>

      <section className="wrap bd-sec" aria-labelledby="bd1">
        <Head n="01" label={j.shapes.title} id="bd1" />
        <div className="bd-shape">
          <p className="bd-big">
            {fig1}
            <s>Figma</s>
            {fig2}
          </p>
          <p className="lead" style={{ maxWidth: 680 }}>{j.shapes.itemBody}</p>
          <p style={{ margin: 0, fontSize: 18 }}>
            {j.shapes.itemFooterLead.replace(/,\s*$/, '')}, <span style={{ color: '#9798fe', fontWeight: 600 }}>{j.shapes.itemFooterAccent}</span>
          </p>
        </div>
      </section>

      <section className="wrap bd-sec" style={{ paddingTop: 0 }} aria-labelledby="bd2">
        <Head n="02" label={j.learning.title} id="bd2" />
        <div className="bd-learn">
          {j.learning.items.map((it, i) => (
            <div key={it.name} className="card" style={tint(PAL[i % 4])}>
              <span className="n" style={{ color: PAL[i % 4] }}>{String(i + 1).padStart(2, '0')}</span>
              <p className="nm">{it.name}</p>
              <p className="cp">{it.caption}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap bd-sec" style={{ paddingTop: 0 }} aria-labelledby="bd3">
        <Head n="03" label={j.howIThink.title} id="bd3" />
        <div className="bd-pr">
          <p style={{ margin: 0, fontSize: 'clamp(16px, 1.5vw, 22px)', lineHeight: 1.5, color: 'rgba(255,255,255,0.4)' }}>{j.howIThink.caption}</p>
          <div className="bd-steps">
            {j.howIThink.beliefs.map((b, i) => (
              <div key={b} className="bd-step" style={{ ['--i' as string]: i, ['--c' as string]: PAL[i % 4] }}>
                <span className="no">{String(i + 1).padStart(2, '0')}</span>
                <p className="tx">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap bd-sec" style={{ paddingTop: 0 }} aria-labelledby="bd4">
        <Head n="04" label={j.inProgress.title} id="bd4" />
        <div className="bd-prog">
          <div className="card" style={{ ...tint('#9798fe'), display: 'flex', alignItems: 'flex-end' }}>
            <p className="h">
              {j.inProgress.headline1}
              <span>{j.inProgress.headline2}</span>
            </p>
          </div>
          <ul className="card" style={{ margin: 0, listStyle: 'none' }}>
            {j.inProgress.items.map((it, i) => (
              <li key={it}>
                <span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: 4, border: `2px solid ${PAL[i % 4]}`, flexShrink: 0 }} />
                {it}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bd-out" aria-labelledby="bd5">
        <div className="wrap bd-sec">
          <Head n="05" label={j.outside.title} id="bd5" />
          <div className="in">
            <span className="bd-life" aria-hidden="true">LIFE</span>
            <div>
              <p className="bd-body">{j.outside.body}</p>
              <p className="bd-stack">
                {outLines.map((l) => (
                  <span key={l.t} style={{ color: l.c }}>{l.t}</span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ClosingBanner line1={t('Good ideas deserve')} line2={t('great execution.')} />
    </SitePage>
  );
}
