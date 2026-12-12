'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useT } from '@/lib/i18n';

const NAV = [
  { label: 'About', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Beyond Design', href: '/beyond-design' },
  { label: 'Resume', href: '#' },
  { label: 'Contact', href: '/contact' },
];

/** A light card in one of the palette colours: a low-opacity fill and a colour outline. */
export function tint(color: string) {
  return { background: `${color}14`, border: `1px solid ${color}59` };
}

/* Shared CSS for the About, Contact and Beyond Design pages. */
export const siteCss = `
.sp{min-height:100vh;background:#0d0d0d;color:#f5f5ff;font-family:Inter,Arial,sans-serif}
.sp a{color:#f5f5ff}
.sp a:hover{color:#23e4a1}
.sp .wrap{max-width:1344px;margin:0 auto;padding-left:48px;padding-right:48px;box-sizing:border-box}
.sp .eyebrow{margin:0;font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#23e4a1;font-weight:600}
.sp .h1{margin:0;font-family:Syne,sans-serif;font-weight:800;font-size:120px;line-height:.9;letter-spacing:-3px;text-transform:uppercase}
.sp .h2{margin:0;font-family:Syne,sans-serif;font-weight:800;font-size:56px;line-height:1;text-transform:uppercase}
.sp .h3{margin:0;font-family:Syne,sans-serif;font-weight:800;font-size:28px;line-height:1.1}
.sp .lead{margin:0;font-size:20px;line-height:1.55;color:#cdcecd}
.sp .body{margin:0;font-size:16px;line-height:1.6;color:#cdcecd}
.sp .card{background:#1b1a1a;border-radius:24px;padding:32px;box-sizing:border-box;border:1px solid rgba(255,255,255,0.06)}
.sp .pill{display:inline-flex;align-items:center;height:40px;padding:0 18px;border-radius:999px;border:1px solid rgba(245,245,255,0.25);font-size:14px}
.sp .btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 28px;border-radius:999px;background:#23e4a1;color:#0d0d0d;font-weight:600;font-size:15px;text-decoration:none;border:0;cursor:pointer;font-family:Inter,sans-serif}
.sp .btn:hover{background:#9798fe;color:#0d0d0d}
.sp .grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.sp .grid3{display:flex;flex-wrap:wrap;gap:24px}
.sp .grid3>*{flex:1 1 320px;min-width:0}
.sp .grid4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
.sp .rows>*{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:12px 48px;padding:28px 0;border-top:1px solid rgba(255,255,255,0.12)}
.sp .rows>*:last-child{border-bottom:1px solid rgba(255,255,255,0.12)}
.sp .stat{display:flex;flex-direction:column;gap:8px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.18)}
.sp .rule{border:0;border-top:1px solid rgba(255,255,255,0.1);margin:0}
.sp .field{display:flex;flex-direction:column;gap:8px;font-size:14px;color:#cdcecd}
.sp .field input,.sp .field textarea{font:400 16px Inter,sans-serif;color:#f5f5ff;background:#0d0d0d;border:1px solid rgba(245,245,255,0.18);border-radius:14px;padding:14px 16px;outline:none;box-sizing:border-box;width:100%}
.sp .field input:focus,.sp .field textarea:focus{border-color:#23e4a1}
@media (max-width:1100px){.sp .h1{font-size:9vw}.sp .h2{font-size:44px}}
@media (max-width:1000px){
.sp .grid4{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:760px){
.sp .wrap{padding-left:20px;padding-right:20px}
.sp .h1{font-size:56px;letter-spacing:-1px}
.sp .h2{font-size:36px}
.sp .lead{font-size:17px}
.sp .grid2,.sp .grid4{grid-template-columns:minmax(0,1fr)}
.sp .rows>*{grid-template-columns:minmax(0,1fr)}
.sp .card{padding:24px}
}
`;

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 28, paddingBottom: 28, gap: 24, flexWrap: 'wrap', maxWidth: 'none' }}>
      <Link href="/" style={{ textDecoration: 'none', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 26, color: '#f5f5ff' }}>
        Rojin Rokhosh
      </Link>
      <nav aria-label="Main" style={{ display: 'flex', gap: 28, flexWrap: 'wrap', fontSize: 14 }}>
        {NAV.map((n) => (
          <Link key={n.label} href={n.href} aria-current={n.label === active ? 'page' : undefined} style={{ textDecoration: 'none', color: n.label === active ? '#23e4a1' : undefined }}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function ClosingBanner({ line1, line2, cta, href = '/contact' }: { line1: string; line2: string; cta?: string; href?: string }) {
  const t = useT();
  return (
    <section className="wrap" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 72, paddingBottom: 72, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, textAlign: 'center', maxWidth: 'none' }}>
      <p className="h2">
        {line1}
        <br />
        <span style={{ color: '#9798fe' }}>{line2}</span>
      </p>
      <Link className="btn" href={href} data-placement="contact banner">
        {cta ?? t('Contact me')}
      </Link>
    </section>
  );
}

export function SitePage({ children }: { active?: string; children: ReactNode }) {
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: siteCss }} />
      <div aria-hidden="true" style={{ height: 104 }} />
      {children}
    </div>
  );
}
