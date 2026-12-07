'use client';

import Link from 'next/link';
import { openCookieSettings } from '@/lib/consent';
import { usePath } from '@/lib/usePath';
import { useT } from '@/lib/i18n';

const css = `
.sfoot{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:24px max(20px,calc((100vw - 1344px)/2 + 48px)) 32px;border-top:1px solid rgba(255,255,255,0.08);background:#0d0d0d;color:#b3b3b3;font:400 13px Inter,Arial,sans-serif}
.sfoot nav{display:flex;gap:20px;flex-wrap:wrap}
.sfoot a,.sfoot button{color:#b3b3b3;text-decoration:underline;background:none;border:0;padding:0;font:inherit;cursor:pointer}
.sfoot a:hover,.sfoot button:hover{color:#23e4a1}
`;

/** Small footer with the legal links, on every page except home (home has its own). */
export default function SiteFooter() {
  const path = usePath();
  const t = useT();
  if (path === '/') return null;
  return (
    <footer className="sfoot">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <span>© 2026 Rojin Rokhosh</span>
      <nav aria-label={t('Legal')}>
        <Link href="/privacy">{t('Privacy and cookies')}</Link>
        <button type="button" onClick={() => openCookieSettings()}>{t('Cookie settings')}</button>
        <a href="mailto:rojinrookhosh@gmail.com">rojinrookhosh@gmail.com</a>
      </nav>
    </footer>
  );
}
