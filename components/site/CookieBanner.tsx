'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { setConsent, trackPage, trackClicks, useConsent, applyAnalytics } from '@/lib/consent';
import { usePath } from '@/lib/usePath';
import { useT } from '@/lib/i18n';

const css = `
.ck{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:980;width:min(560px,calc(100% - 24px));box-sizing:border-box;padding:22px 22px 18px;border-radius:20px;background:#141414;border:1px solid rgba(245,245,255,0.14);box-shadow:0 20px 60px rgba(0,0,0,0.45);color:#f5f5ff;font-family:Inter,Arial,sans-serif;animation:ck-in .35s cubic-bezier(.22,1,.36,1)}
@keyframes ck-in{from{opacity:0;transform:translate(-50%,16px)}to{opacity:1;transform:translate(-50%,0)}}
.ck h2{margin:0 0 6px;font-family:Syne,sans-serif;font-weight:800;font-size:20px !important;padding-right:28px}
.ck p{margin:0;font-size:14px;line-height:1.55;color:#cdcecd}
.ck a{color:#23e4a1}
.ck .x{position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:999px;border:0;background:transparent;color:#b3b3b3;font-size:20px;line-height:1;cursor:pointer}
.ck .x:hover{color:#f5f5ff}
.ck .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.ck button.b{flex:1 1 140px;height:44px;border-radius:999px;font:600 14px Inter,sans-serif;cursor:pointer}
.ck .acc{background:#23e4a1;color:#0d0d0d;border:0}
.ck .acc:hover{background:#FFE585}
.ck .rej{background:transparent;color:#f5f5ff;border:1px solid rgba(245,245,255,0.35)}
.ck .rej:hover{border-color:#f5f5ff}
.ck .cust{all:unset;cursor:pointer;font-size:13px;color:#b3b3b3;text-decoration:underline;margin-top:12px;display:inline-block}
.ck .opt{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:12px 0;border-top:1px solid rgba(255,255,255,0.08)}
.ck .opt b{display:block;font-size:14px;margin-bottom:2px}
.ck .opt span{font-size:13px;color:#b3b3b3;line-height:1.45}
.ck .sw{position:relative;flex-shrink:0;width:44px;height:26px;border-radius:999px;border:0;background:#3b3a3a;cursor:pointer;transition:background .2s ease}
.ck .sw[aria-checked="true"]{background:#23e4a1}
.ck .sw[disabled]{opacity:.55;cursor:not-allowed}
.ck .sw::after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:999px;background:#f5f5ff;transition:transform .2s ease}
.ck .sw[aria-checked="true"]::after{transform:translateX(18px)}
`;

/** Cookie banner. Reject is as easy as accept; closing it with the X means no consent. */
export default function CookieBanner() {
  const { consent, request } = useConsent();
  const path = usePath();
  const t = useT();
  const [seenRequest, setSeenRequest] = useState(0);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  const open = consent === null || request !== seenRequest;

  // Turn analytics on for a returning visitor who accepted before.
  useEffect(() => {
    if (consent?.analytics) applyAnalytics(true);
  }, [consent?.analytics]);

  useEffect(() => {
    trackPage(path);
  }, [path, consent?.analytics]);

  useEffect(() => trackClicks(), []);

  if (!open) {
    return null;
  }

  const done = (on: boolean) => {
    setConsent(on);
    setSeenRequest(request);
    setCustom(false);
  };

  return (
    <div className="ck" role="dialog" aria-modal="false" aria-labelledby="ck-title">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <button type="button" className="x" aria-label={t('Close and refuse analytics cookies')} onClick={() => done(false)}>
        ×
      </button>
      <h2 id="ck-title">{t('Cookies, briefly')}</h2>
      <p>
        {t('This site uses only the storage it needs to work. With your permission it also uses Mixpanel to count visits, see which projects people open and replay how the pages are used, so I can improve the portfolio. Nothing is used for ads.')}{' '}
        <Link href="/privacy">{t('Privacy and cookie policy')}</Link>
      </p>
      {custom && (
        <div style={{ marginTop: 14 }}>
          <div className="opt">
            <div>
              <b>{t('Necessary')}</b>
              <span>{t('Remembers your cookie choice and your language, and is always on.')}</span>
            </div>
            <button type="button" className="sw" role="switch" aria-checked="true" aria-label={t('Necessary storage, always on')} disabled />
          </div>
          <div className="opt">
            <div>
              <b>{t('Analytics (Mixpanel)')}</b>
              <span>{t('Pages viewed, scrolling, time on page, clicks and a session replay, with an approximate city. Form fields are never recorded. Off until you turn it on.')}</span>
            </div>
            <button type="button" className="sw" role="switch" aria-checked={analytics} aria-label={t('Analytics cookies')} onClick={() => setAnalytics((a) => !a)} />
          </div>
        </div>
      )}
      <div className="row">
        <button type="button" className="b rej" onClick={() => done(false)}>
          {t('Reject')}
        </button>
        {custom ? (
          <button type="button" className="b acc" onClick={() => done(analytics)}>
            {t('Save choice')}
          </button>
        ) : (
          <button type="button" className="b acc" onClick={() => done(true)}>
            {t('Accept')}
          </button>
        )}
      </div>
      {!custom && (
        <button type="button" className="cust" onClick={() => { setAnalytics(!!consent?.analytics); setCustom(true); }}>
          {t('Choose what to allow')}
        </button>
      )}
    </div>
  );
}
