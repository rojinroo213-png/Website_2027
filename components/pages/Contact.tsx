'use client';

import { useState, type FormEvent } from 'react';
import { useLegacy } from '@/lib/legacy';
import { useT } from '@/lib/i18n';
import Link from 'next/link';
import { SitePage, tint } from '@/components/site/SiteChrome';
import { track } from '@/lib/consent';

const EMAIL = 'rojinrookhosh@gmail.com';
const PAL = ['#23e4a1', '#9798fe', '#34bec5', '#FFE585'];

const extra = `
.ct-grid{display:grid;grid-template-columns:1.3fr 1fr;gap:24px;align-items:start}
.ct-help{display:flex;flex-wrap:wrap;gap:10px}
@media (max-width:1000px){.ct-grid{grid-template-columns:1fr}}
`;

export default function ContactPage() {
  const c = useLegacy().contact;
  const t = useT();
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || '').trim();
    const lines = [
      `Name: ${get('name')}`,
      `Email: ${get('email')}`,
      get('company') && `Company / brand: ${get('company')}`,
      get('type') && `Project type: ${get('type')}`,
      get('budget') && `Budget / timeline: ${get('budget')}`,
      '',
      get('message'),
    ];
    const subject = `Project enquiry from ${get('name') || 'your website'}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.filter((x, i) => x || i === 5).join('\n'))}`;
    track('Contact form sent', { project_type: get('type') || undefined });
    setSent(true);
  }

  return (
    <SitePage active="Contact">
      <style dangerouslySetInnerHTML={{ __html: extra }} />

      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 64, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <h1 className="h1 otl otl-white">
          {c.hero.title1}
          <br />
          <span style={{ color: '#23e4a1' }}>{c.hero.title2}</span>
        </h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap', alignItems: 'flex-end', paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <p className="lead" style={{ maxWidth: 640 }}>
            <b style={{ color: '#f5f5ff' }}>{c.hero.leadHi}</b>
            <span style={{ color: '#23e4a1', fontWeight: 600 }}>{c.hero.leadAccent}</span> {c.hero.body}
          </p>
          <p style={{ margin: 0, fontSize: 15, color: '#818181', maxWidth: 320 }}>{c.hero.caption}</p>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="ct-grid">
          <form className="card" onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p className="eyebrow">{c.form.sectionTitle}</p>
              <p className="h3">
                {c.form.heading1} <span style={{ color: '#9798fe' }}>{c.form.heading2}</span>
              </p>
            </div>
            <div className="grid2" style={{ gap: 16 }}>
              <label className="field">
                {c.form.labels.name}
                <input name="name" required placeholder={c.form.placeholders.name} autoComplete="name" />
              </label>
              <label className="field">
                {c.form.labels.email}
                <input name="email" type="email" required placeholder={c.form.placeholders.email} autoComplete="email" />
              </label>
              <label className="field">
                {c.form.labels.company}
                <input name="company" placeholder={c.form.placeholders.company} />
              </label>
              <label className="field">
                {c.form.labels.budget}
                <input name="budget" placeholder={c.form.placeholders.budget} />
              </label>
            </div>
            <label className="field">
              {c.form.labels.projectType}
              <input name="type" placeholder={c.form.placeholders.projectType} />
            </label>
            <label className="field">
              {c.form.labels.message}
              <textarea name="message" required rows={6} placeholder={c.form.placeholders.message} />
            </label>
            <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14, lineHeight: 1.5, color: '#cdcecd', cursor: 'pointer' }}>
              <input type="checkbox" name="privacy" required style={{ width: 18, height: 18, marginTop: 2, accentColor: '#23e4a1', flexShrink: 0 }} />
              <span>
                {t('I have read the')} <Link href="/privacy" style={{ color: '#23e4a1' }}>{t('privacy policy')}</Link>. {t('I use your name and email only to reply to you.')}
              </span>
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <button className="btn" type="submit">
                {c.form.submit}
              </button>
              <span role="status" style={{ fontSize: 14, color: '#818181' }}>
                {sent ? t('Your email app opened with the message. Send it from there.') : t('The button opens your email app with the message filled in.')}
              </span>
            </div>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16, borderTop: '4px solid #34bec5' }}>
              <p className="h3">{c.help.title}</p>
              <p className="body">{c.help.caption}</p>
              <div className="ct-help">
                {c.help.items.map((i, k) => (
                  <span key={i} className="pill" style={{ borderColor: PAL[k % 4], color: PAL[k % 4] }}>
                    {i}
                  </span>
                ))}
              </div>
            </div>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12, ...tint('#23e4a1') }}>
              <p className="h3">{c.preferEmail.title}</p>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5, color: '#cdcecd' }}>
                {c.preferEmail.heading1} {c.preferEmail.heading2}
              </p>
              <a href={`mailto:${EMAIL}`} style={{ alignSelf: 'flex-start', backgroundImage: 'linear-gradient(90deg, #23e4a1 0%, #9798fe 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', WebkitTextFillColor: 'transparent', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(17px, 1.45vw, 22px)', overflowWrap: 'normal' }}>
                {EMAIL.split('@')[0]}@<wbr />{EMAIL.split('@')[1]}
              </a>
            </div>
            <div className="card" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a className="pill" href="https://www.linkedin.com/in/rojin-rokhosh/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                LinkedIn
              </a>
              <a className="pill" href="https://www.behance.net/rojminographics" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                Behance
              </a>
              <span className="pill" style={{ borderColor: 'transparent', color: '#818181' }}>
                {t('Rome, Italy')}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 72, paddingBottom: 72, textAlign: 'center', maxWidth: 'none' }}>
        <p className="h2">
          {c.closingBanner.headline}
          <br />
          <span style={{ color: '#9798fe' }}>{c.closingBanner.body}</span>
        </p>
      </section>
    </SitePage>
  );
}
