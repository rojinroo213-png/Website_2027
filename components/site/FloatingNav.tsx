'use client';

import Link from 'next/link';
import { track } from '@/lib/consent';
import { useEffect, useRef, useState } from 'react';
import { usePath } from '@/lib/usePath';
import { cvHref, setLang, useLang, useT } from '@/lib/i18n';

const LINKS = [
  { num: '01', label: 'Home', note: 'Start here', href: '/' },
  { num: '02', label: 'About', note: 'Eight years, four countries', href: '/about' },
  { num: '03', label: 'Portfolio', note: '9 projects', href: '/portfolio' },
  { num: '04', label: 'Beyond Design', note: 'Journal', href: '/beyond-design' },
  { num: '05', label: 'Resume', note: 'PDF', href: 'cv' },
  { num: '06', label: 'Contact', note: "Let's talk", href: '/contact' },
];

const css = `
.fnav{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:900;width:min(1344px,calc(100% - 32px));box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 8px 8px 22px;border-radius:999px;background:rgba(13,13,13,0.72);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(245,245,255,0.12);box-shadow:0 12px 40px rgba(0,0,0,0.25);font-family:Inter,Arial,sans-serif;transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .35s ease}
.fnav.hide{transform:translate(-50%,-130%);opacity:0}
.fnav a{color:#f5f5ff;text-decoration:none}
.fnav .mark{font-family:Syne,sans-serif;font-weight:800;font-size:20px;white-space:nowrap}
.fnav .acts{display:flex;align-items:center;gap:8px}
.fnav .back{display:flex;align-items:center;gap:8px;height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(245,245,255,0.25);font-size:14px}
.fnav .back:hover{border-color:#23e4a1;color:#23e4a1}
.fnav .menu{display:flex;align-items:center;gap:12px;height:44px;padding:0 20px;border-radius:999px;border:0;background:#23e4a1;color:#0d0d0d;font:600 14px Inter,sans-serif;cursor:pointer}
.fnav .menu:hover{background:#FFE585}
.fover{position:fixed;inset:0;z-index:950;background:#0d0d0d;color:#f5f5ff;display:flex;flex-direction:column;gap:28px;padding:24px max(24px,calc((100vw - 1344px)/2)) 40px;box-sizing:border-box;overflow-y:auto;font-family:Inter,Arial,sans-serif;animation:fover-in .3s ease}
@keyframes fover-in{from{opacity:0}to{opacity:1}}
.fover .top{display:flex;justify-content:space-between;align-items:center;gap:16px}
.fover .close{height:44px;padding:0 22px;border-radius:999px;border:1px solid rgba(245,245,255,0.3);background:transparent;color:#f5f5ff;font:600 14px Inter,sans-serif;cursor:pointer}
.fover .close:hover{border-color:#FFE585;color:#FFE585}
.fover nav{display:flex;flex-direction:column;border-top:1px solid rgba(255,255,255,0.1)}
.fover nav a{display:flex;align-items:baseline;gap:28px;padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.1);text-decoration:none;color:#f5f5ff}
.fover nav a .lbl{font-family:Syne,sans-serif;font-weight:800;font-size:clamp(32px,5vw,56px);line-height:1;text-transform:uppercase;letter-spacing:0.02em;color:#0d0d0d;-webkit-text-fill-color:#0d0d0d;-webkit-text-stroke-width:4px;-webkit-text-stroke-color:#f5f5ff;paint-order:stroke fill;transition:-webkit-text-fill-color .25s ease,-webkit-text-stroke-color .25s ease}
.fover nav a:hover .lbl,.fover nav a[aria-current="page"] .lbl{-webkit-text-fill-color:#23e4a1;-webkit-text-stroke-color:#23e4a1}
.fover nav a .num{font-size:14px;color:#8a8a8a;width:32px;flex-shrink:0}
.fover nav a .note{margin-left:auto;font-size:15px;color:#b3b3b3;text-align:right}
.fover .soc{display:flex;gap:10px;flex-wrap:wrap;margin-top:auto}
.fover .soc a{display:inline-flex;align-items:center;height:40px;padding:0 18px;border-radius:999px;border:1px solid rgba(245,245,255,0.25);color:#f5f5ff;text-decoration:none;font-size:14px}
.fover .soc a:hover{border-color:#23e4a1;color:#23e4a1}

.side{position:fixed;top:50%;z-index:900;display:flex;align-items:center;gap:12px;writing-mode:vertical-rl;padding:22px 0;width:48px;justify-content:center;border-radius:999px;font:600 14px Inter,sans-serif;text-decoration:none;cursor:pointer;letter-spacing:0.5px;transition:background .25s ease,color .25s ease,border-color .25s ease}
.side.l{left:16px;transform:translateY(-50%) rotate(180deg);background:#23e4a1;color:#0d0d0d;border:0}
.side.l:hover{background:#FFE585}
.side.r{right:16px;transform:translateY(-50%);background:rgba(13,13,13,0.6);color:#f5f5ff;border:1px solid rgba(245,245,255,0.3);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.side.r:hover{border-color:#23e4a1;color:#23e4a1}
.side svg{transform:rotate(90deg)}
.side.r svg{transform:none}
.lang{display:inline-flex;align-items:center;height:44px;padding:4px;border-radius:999px;border:1px solid rgba(245,245,255,0.25);background:rgba(13,13,13,0.6);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.lang button{height:34px;min-width:38px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:#b3b3b3;font:600 12px Inter,sans-serif;letter-spacing:1px;cursor:pointer}
.lang button[aria-pressed="true"]{background:#f5f5ff;color:#0d0d0d}
.lang button:hover:not([aria-pressed="true"]){color:#23e4a1}
.lang.fixed{position:fixed;right:16px;top:calc(50% + 116px);z-index:900;flex-direction:column;width:48px;padding:4px;box-sizing:border-box}
.lang.fixed button{min-width:0;width:38px;padding:0}
@media (max-width:1100px){.lang.fixed{flex-direction:row;width:auto;top:12px;right:auto;left:50%;transform:translateX(-50%)}.lang.fixed button{width:auto;padding:0 10px}}
.lang.fixed{height:auto}
@media (max-width:1100px){
.side{top:auto;bottom:14px;writing-mode:horizontal-tb;width:auto;height:48px;padding:0 20px}
.side.l{transform:none;left:14px}
.side.r{transform:none;right:14px}
.side svg{transform:none}
}
@media (max-width:760px){
.fnav{top:10px;width:calc(100% - 20px);padding:6px 6px 6px 16px}
.fnav .mark{font-size:17px}
.fnav .back span{display:none}
.fnav .back{padding:0 14px}
.fover nav a{gap:14px;padding:14px 0}
.fover nav a .note{display:none}
}
@media (max-width:480px){
.fnav .mark{font-size:15px}
.fnav .menu{padding:0 14px}
.fnav .menu .mtxt{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.fnav .acts{gap:6px}
.fover nav a .lbl{font-size:26px;-webkit-text-stroke-width:3px}
}
`;

/** Floating, closed navigation bar. It opens a full-screen menu. Not shown on the home page, which has its own menu. */
function LangSwitch({ fixed = false }: { fixed?: boolean }) {
  const lang = useLang();
  return (
    <div className={`lang${fixed ? ' fixed' : ''}`} role="group" aria-label={lang === 'it' ? 'Lingua' : 'Language'}>
      {(['en', 'it'] as const).map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} aria-label={l === 'en' ? 'English' : 'Italiano'} onClick={() => {
          if (l !== lang) track('language_switched', { to: l, from: lang });
          setLang(l);
        }}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function FloatingNav() {
  const lang = useLang();
  const t = useT();
  const cv = cvHref(lang);
  const path = usePath();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;
  const setOpen = (v: boolean) => setOpenAt(v ? path : null);
  const [hidden, setHidden] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const isHome = path === '/';
  const isWork = path.startsWith('/work/');

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 240 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenAt(null);
        btn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);


  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {isHome ? (
        <>
          <button ref={btn} type="button" className="side l" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
            {t('Explore')}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <a className="side r" href={cv} target="_blank" rel="noopener" download>
            {t('Download CV')}
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v13M6 11l6 6 6-6M5 21h14" />
            </svg>
          </a>
          <LangSwitch fixed />
        </>
      ) : (
      <header className={`fnav${hidden && !open ? ' hide' : ''}`}>
        <Link className="mark" href="/">
          Rojin Rokhosh
        </Link>
        <div className="acts">
          <LangSwitch />
          {isWork && (
            <Link className="back" href="/portfolio" aria-label={t('All work')}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span>{t('All work')}</span>
            </Link>
          )}
          <button ref={btn} type="button" className="menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
            <span className="mtxt">{t('Menu')}</span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>
      )}
      {open && (
        <div id="site-menu" className="fover" role="dialog" aria-modal="true" aria-label={t('Site menu')}>
          <div className="top">
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 22 }}>Rojin Rokhosh</span>
            <button type="button" className="close" autoFocus onClick={() => { setOpen(false); btn.current?.focus(); }}>
              {t('Close')}
            </button>
          </div>
          <nav aria-label="Main">
            {LINKS.map((l) =>
              l.href === 'cv' ? (
                <a key={l.label} href={cv} target="_blank" rel="noopener" onClick={() => setOpen(false)}>
                  <span className="num">{l.num}</span>
                  <span className="lbl">{t(l.label)}</span>
                  <span className="note">{t(l.note)}</span>
                </a>
              ) : (
                <Link key={l.label} href={l.href} aria-current={l.href === path ? 'page' : undefined} onClick={() => setOpen(false)}>
                  <span className="num">{l.num}</span>
                  <span className="lbl">{t(l.label)}</span>
                  <span className="note">{t(l.note)}</span>
                </Link>
              ),
            )}
          </nav>
          <div className="soc">
            <a href="https://www.linkedin.com/in/rojin-rokhosh/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.behance.net/rojminographics" target="_blank" rel="noopener noreferrer">Behance</a>
            <a href="mailto:rojinrookhosh@gmail.com">rojinrookhosh@gmail.com</a>
            <Link href="/privacy" onClick={() => setOpen(false)}>{t('Privacy and cookies')}</Link>
            <LangSwitch />
          </div>
        </div>
      )}
    </>
  );
}
