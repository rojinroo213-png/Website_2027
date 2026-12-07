'use client';

/*
 * Cookie consent and analytics.
 *
 * Mixpanel loads only after the visitor accepts analytics. Until then no
 * analytics cookie or storage is written and no event is sent. The choice is
 * kept in localStorage for 6 months, then the banner asks again.
 *
 * Set NEXT_PUBLIC_MIXPANEL_TOKEN to turn analytics on. Without it, nothing loads.
 */

import { useSyncExternalStore } from 'react';

export type Consent = { analytics: boolean; at: number };

const KEY = 'rr-consent-v1';
const MAX_AGE = 1000 * 60 * 60 * 24 * 182;
const listeners = new Set<() => void>();
let cache: Consent | null | undefined;
let openRequest = 0;

function read(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    if (typeof c.at !== 'number' || Date.now() - c.at > MAX_AGE) return null;
    return c;
  } catch {
    return null;
  }
}

function emit() {
  listeners.forEach((l) => l());
}

export function getConsent(): Consent | null {
  if (cache === undefined) cache = typeof window === 'undefined' ? null : read();
  return cache;
}

export function setConsent(analytics: boolean) {
  cache = { analytics, at: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* storage can be blocked; the choice then lasts for this visit */
  }
  applyAnalytics(analytics);
  emit();
}

/** Opens the cookie settings again, for example from a footer link. */
export function openCookieSettings() {
  openRequest += 1;
  emit();
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useConsent(): { consent: Consent | null; request: number } {
  const consent = useSyncExternalStore(subscribe, getConsent, () => null);
  const request = useSyncExternalStore(subscribe, () => openRequest, () => 0);
  return { consent, request };
}

/* ---------- Mixpanel ---------- */

const TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN || '';
type MP = typeof import('mixpanel-browser').default;
let mp: MP | null = null;
let loading: Promise<MP | null> | null = null;

function load(): Promise<MP | null> {
  if (!TOKEN || typeof window === 'undefined') return Promise.resolve(null);
  if (mp) return Promise.resolve(mp);
  if (!loading) {
    loading = import('mixpanel-browser').then((m) => {
      mp = m.default;
      mp.init(TOKEN, {
        api_host: 'https://api-eu.mixpanel.com', // EU data residency
        persistence: 'localStorage',
        ip: false, // do not keep the visitor IP for geolocation
        track_pageview: false,
        opt_out_tracking_by_default: true,
      });
      return mp;
    });
  }
  return loading;
}

export async function applyAnalytics(on: boolean) {
  if (!TOKEN) return;
  if (on) {
    const m = await load();
    m?.opt_in_tracking();
  } else if (mp) {
    mp.opt_out_tracking();
    mp.reset();
  }
}

/* Event names match the old site, so existing Mixpanel reports keep working. */
const CASE_STUDY = /^\/work\/([^/?#]+)/;

export async function trackPage(path: string) {
  if (!getConsent()?.analytics) return;
  const m = await load();
  if (!m) return;
  m.track('page_viewed', {
    path,
    referrer: document.referrer || undefined,
    language: document.documentElement.lang || undefined,
  });
  const slug = path.match(CASE_STUDY)?.[1];
  if (slug) m.track('case_study_viewed', { slug });
}

function classifyExternal(href: string): string | null {
  if (href.startsWith('mailto:')) return 'email';
  if (href.includes('wa.me/') || href.includes('whatsapp.com')) return 'whatsapp';
  if (href.includes('linkedin.com')) return 'linkedin';
  if (href.includes('behance.net')) return 'behance';
  if (href.includes('instagram.com')) return 'instagram';
  return null;
}

function contactSource(a: Element, path: string): string {
  if (a.closest('header, .fnav, .fover')) return 'navbar';
  if (a.closest('footer')) return 'footer';
  if (path.startsWith('/about')) return 'about_hero';
  if (CASE_STUDY.test(path)) return 'case_study';
  if (path.startsWith('/portfolio')) return 'portfolio_hero';
  return 'other';
}

/** One document listener for CV downloads, contact links and social links. */
export function trackClicks(): () => void {
  const onClick = (e: MouseEvent) => {
    const a = e.target instanceof Element ? e.target.closest('a') : null;
    const href = a?.getAttribute('href');
    if (!a || !href) return;
    const path = location.pathname;
    if (/\.pdf($|\?)/i.test(href) && href.includes('/cv/')) {
      track('cv_downloaded', { source: a.closest('header, .fnav, .fover, .tab') ? 'navbar' : 'resume_page', language: document.documentElement.lang });
    } else if (/^(https?:\/\/[^/]+)?\/contact(\/|$|\?|#)/.test(href)) {
      track('contact_cta_clicked', { source: contactSource(a, path) });
    } else {
      const dest = classifyExternal(href);
      if (dest) track('external_link_clicked', { destination: dest, source: a.closest('footer') ? 'footer' : 'other' });
    }
  };
  document.addEventListener('click', onClick, { capture: true });
  return () => document.removeEventListener('click', onClick, { capture: true });
}

export async function track(event: string, props?: Record<string, unknown>) {
  if (!getConsent()?.analytics) return;
  const m = await load();
  m?.track(event, props);
}
