'use client';

import type { ReactNode } from 'react';
import { SitePage } from '@/components/site/SiteChrome';
import { openCookieSettings } from '@/lib/consent';

const EMAIL = 'rojinrookhosh@gmail.com';
const UPDATED = '7 December 2026';

const extra = `
.pv{max-width:820px}
.pv h2{margin:56px 0 14px;font-family:Syne,sans-serif;font-weight:800;font-size:28px;line-height:1.15}
.pv h3{margin:28px 0 8px;font-size:17px;font-weight:600}
.pv p,.pv li{font-size:16px;line-height:1.65;color:#cdcecd}
.pv p{margin:0 0 12px}
.pv ul{margin:0 0 12px;padding-left:20px}
.pv a{color:#23e4a1}
.pv table{width:100%;border-collapse:collapse;font-size:14px;margin:8px 0 12px}
.pv th,.pv td{text-align:left;vertical-align:top;padding:12px 10px;border-bottom:1px solid rgba(255,255,255,0.1);color:#cdcecd}
.pv th{color:#f5f5ff;font-weight:600}
.pv code{font-size:13px;color:#f5f5ff}
.pv .tw{overflow-x:auto}
`;

function S({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <SitePage>
      <style dangerouslySetInnerHTML={{ __html: extra }} />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
        <div className="pv">
          <h1 className="h1 otl otl-white" style={{ fontSize: 'clamp(44px, 7vw, 96px)' }}>
            Privacy <span style={{ color: '#23e4a1' }}>and cookies</span>
          </h1>
          <p style={{ marginTop: 24 }}>Last updated: {UPDATED}</p>
          <p>
            This page explains which personal data this website collects, why, and what you can do about it. It covers the
            whole site, the contact form and the cookies and similar storage it uses.
          </p>
          <button type="button" className="btn" style={{ marginTop: 8 }} onClick={() => openCookieSettings()}>
            Change cookie settings
          </button>

          <S id="who" title="Who is responsible">
            <p>
              The data controller is Rojin Rokhosh, product designer, Rome, Italy. For any question about your data, write to{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </S>

          <S id="what" title="What data, why, and on what basis">
            <h3>1. Contact form and emails</h3>
            <p>
              When you use the contact form or write to me, I receive your name, your email address and what you choose to write
              (for example company, project type, budget and message).
            </p>
            <ul>
              <li>Purpose: to read your message and reply, and to discuss a possible project.</li>
              <li>Legal basis: steps you ask for before a possible contract, and my legitimate interest in answering messages (GDPR art. 6(1)(b) and (f)).</li>
              <li>Retention: as long as needed to reply and, if we work together, for the project. Then I delete it within 24 months of the last contact, unless the law asks me to keep it longer.</li>
              <li>I do not add you to a newsletter and I do not sell or share your data for marketing.</li>
            </ul>

            <h3>2. Analytics with Mixpanel (only with your consent)</h3>
            <p>
              If you accept analytics cookies, the site uses Mixpanel to measure which pages are viewed and which projects are
              opened. This helps me improve the portfolio. Mixpanel receives a random identifier, the pages you view, the clicks
              on the site, your browser, device type and approximate country. It is set not to keep your IP address.
            </p>
            <ul>
              <li>Legal basis: your consent (GDPR art. 6(1)(a)). You can withdraw it at any time with the button above.</li>
              <li>Provider: Mixpanel, Inc. (USA). Data is stored in Mixpanel&apos;s EU data centre. Any transfer to the USA is covered by the EU-US Data Privacy Framework and by standard contractual clauses.</li>
              <li>Retention: analytics data is kept for at most 24 months.</li>
              <li>If you reject or ignore the banner, Mixpanel does not load and nothing is sent.</li>
            </ul>

            <h3>3. Technical data</h3>
            <p>
              The hosting provider of the site may record technical logs, such as IP address, date and time and the page
              requested, to deliver the site and keep it secure (legitimate interest, GDPR art. 6(1)(f)). These logs are kept for
              a short time. The fonts are hosted on this site, so no font service receives your data.
            </p>
          </S>

          <S id="cookies" title="Cookies and similar storage">
            <p>
              The site stores small pieces of data in your browser. Necessary storage works without consent. Analytics storage is
              used only after you accept it.
            </p>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Type</th>
                    <th scope="col">Purpose</th>
                    <th scope="col">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>rr-consent-v1</code></td>
                    <td>Necessary, local storage</td>
                    <td>Remembers your cookie choice</td>
                    <td>6 months</td>
                  </tr>
                  <tr>
                    <td><code>mp_[token]_mixpanel</code></td>
                    <td>Analytics, local storage (Mixpanel)</td>
                    <td>Random identifier and session data for visit statistics</td>
                    <td>Until you withdraw consent or clear your browser data</td>
                  </tr>
                  <tr>
                    <td><code>__mp_opt_in_out_[token]</code></td>
                    <td>Necessary, local storage (Mixpanel)</td>
                    <td>Remembers whether analytics is allowed</td>
                    <td>Until you clear your browser data</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The site does not use advertising or social media tracking cookies. The banner asks again after 6 months, or
              earlier if this policy changes.
            </p>
          </S>

          <S id="rights" title="Your rights">
            <p>Under the GDPR you can ask me to:</p>
            <ul>
              <li>see the data I have about you, and get a copy;</li>
              <li>correct it or delete it;</li>
              <li>limit how I use it, or object to its use;</li>
              <li>receive it in a common format to give to someone else;</li>
              <li>withdraw your consent to analytics at any time, without effect on what happened before.</li>
            </ul>
            <p>
              Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. I reply within one month. You can also complain to the Italian
              data protection authority, the Garante per la protezione dei dati personali (
              <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">garanteprivacy.it</a>).
            </p>
          </S>

          <S id="changes" title="Changes">
            <p>If this policy changes, the date at the top changes too. Important changes are shown in the cookie banner.</p>
          </S>
        </div>
      </section>
    </SitePage>
  );
}
