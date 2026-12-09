'use client';

import Link from 'next/link';
import { openCookieSettings } from '@/lib/consent';
import { usePath } from '@/lib/usePath';
import { useT } from '@/lib/i18n';
import { trailOf } from '@/lib/routes';

const css = `
.sfoot{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:20px max(20px,calc((100vw - 1344px)/2 + 48px)) 32px;border-top:1px solid rgba(255,255,255,0.08);background:#0d0d0d;color:#b3b3b3;font:400 13px Inter,Arial,sans-serif}
.sfoot nav{display:flex;gap:20px;flex-wrap:wrap}
.sfoot a,.sfoot button{color:#b3b3b3;text-decoration:underline;background:none;border:0;padding:0;font:inherit;cursor:pointer}
.sfoot a:hover,.sfoot button:hover{color:#23e4a1}
.sfoot-wrap{background:#0d0d0d;border-top:1px solid rgba(255,255,255,0.08)}
.sfoot-top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px 32px;flex-wrap:wrap;padding:24px max(20px,calc((100vw - 1344px)/2 + 48px)) 0;font:400 13px Inter,Arial,sans-serif;color:#b3b3b3}
.sfoot-top ol{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none}
.sfoot-top li+li::before{content:'›';margin-right:6px;color:#666}
.sfoot-top a{color:#b3b3b3;text-decoration:none}
.sfoot-top a:hover{color:#23e4a1}
.sfoot-top [aria-current]{color:#f5f5ff}
.sfoot-top nav.site{display:flex;gap:18px;flex-wrap:wrap}
.sfoot-wrap .sfoot{border-top:0}
`;

const SITE_LINKS: [string, string][] = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/portfolio', 'Portfolio'],
  ['/beyond-design', 'Beyond Design'],
  ['/contact', 'Contact'],
];

/** Small footer with the legal links, on every page except home (home has its own). */
export default function SiteFooter() {
  const path = usePath();
  const t = useT();
  if (path === '/') return null;
  const crumbs = trailOf(path);
  return (
    <div className="sfoot-wrap">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="sfoot-top">
        {crumbs.length > 1 ? (
          <nav aria-label={t('Breadcrumb')}>
            <ol>
              {crumbs.map(([name, href], i) => (
                <li key={href}>
                  {i === crumbs.length - 1 ? <span aria-current="page">{t(name)}</span> : <Link href={href}>{t(name)}</Link>}
                </li>
              ))}
            </ol>
          </nav>
        ) : (
          <span />
        )}
        <nav className="site" aria-label={t('Site')}>
          {SITE_LINKS.filter(([href]) => href !== path).map(([href, name]) => (
            <Link key={href} href={href}>
              {t(name)}
            </Link>
          ))}
        </nav>
      </div>
      <footer className="sfoot">
        <span>© 2026 Rojin Rokhosh</span>
        <nav aria-label={t('Legal')}>
          <Link href="/privacy">{t('Privacy and cookies')}</Link>
          <button type="button" onClick={() => openCookieSettings()}>{t('Cookie settings')}</button>
          <a href="mailto:rojinrookhosh@gmail.com">rojinrookhosh@gmail.com</a>
        </nav>
      </footer>
    </div>
  );
}
