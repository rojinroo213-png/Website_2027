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

const KEY = 'rr-consent-v3'; // v3: session replay and click capture added (10 Dec 2026), so the banner asks again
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
        ip: true, // city and country for $city / mp_country_code; Mixpanel does not store the IP itself
        track_pageview: false,
        opt_out_tracking_by_default: true,
        // Session replay: every session, after consent. The text and images of the
        // site are public, so they show in the replay; form fields stay hidden
        // (record_mask_all_inputs is on by default).
        record_sessions_percent: 100,
        record_mask_all_text: false,
        record_block_selector: '',
        record_heatmap_data: true,
        // Clicks anywhere on the page, with the text of what was clicked. Page views
        // and scroll come from our own events.
        autocapture: {
          pageview: false,
          click: true,
          dead_click: true,
          rage_click: true,
          capture_text_content: true,
          input: false,
          scroll: false,
          submit: false,
        },
      });
      mp.register({ platform: platform() });
      return mp;
    });
  }
  return loading;
}

export async function applyAnalytics(on: boolean) {
  if (!TOKEN) return;
  if (on) {
    const m = await load();
    if (!m) return;
    if (!m.has_opted_in_tracking()) m.opt_in_tracking({ track: () => undefined }); // no $opt_in event
    // An anonymous profile per browser, so Users shows each visitor's pages, clicks and replays.
    // Profiles need an identified user: the id is made from the random device id, never a name.
    const device = String(m.get_property('$device_id') ?? '');
    if (device && !m.get_property('$user_id')) m.identify(`visitor-${device}`);
    m.people.set_once({
      $name: `Visitor ${device.slice(0, 8)}`,
      'first seen': new Date().toISOString(),
      'first page': location.pathname,
      'first referrer': document.referrer || 'direct',
    });
    m.people.set({ platform: platform(), language: document.documentElement.lang || 'en' });
    // The SDK decides on replay when it loads, before consent; start it now that consent is given.
    m.start_session_recording();
  } else if (mp) {
    mp.stop_session_recording();
    mp.opt_out_tracking();
    mp.reset();
    lastTracked = '';
  }
}

/*
 * Events, as in the tracking plan (Mixpanel Analytics Tracking Plan 2027).
 * Names and property names are lowercase with spaces.
 *   page view       every page the visitor opens
 *   contact page    the visitor opens the contact page (a possible client)
 *   contact banner  the visitor clicks a contact call to action on any page
 *   know more       the visitor opens the About page or LinkedIn / Behance from a link
 *   download cv     the visitor opens or downloads a CV
 *   contact form sent  the contact form was sent (not in the plan; the strongest lead signal)
 * Every event also has "platform" (mobile or desktop). Mixpanel adds $os,
 * $browser, $city, $initial_referrer and the other default properties itself.
 */

function platform(): 'mobile' | 'desktop' {
  const nav = navigator as Navigator & { userAgentData?: { mobile?: boolean } };
  if (typeof nav.userAgentData?.mobile === 'boolean') return nav.userAgentData.mobile ? 'mobile' : 'desktop';
  return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
}

// The current page view: when it started and how far the visitor scrolled.
let pageStart = 0;
let maxScroll = 0;
let previousPath = '';
let currentPath = '';
let lastTracked = ''; // the path of the last "page view" sent, so a page counts once

function onScroll() {
  const el = document.documentElement;
  const room = el.scrollHeight - window.innerHeight;
  const pct = room > 0 ? Math.round((window.scrollY / room) * 100) : 100;
  if (pct > maxScroll) maxScroll = Math.min(100, pct);
}

/** "time spent (seconds)" and "% scrolled" on the current page, so far. */
function engagement() {
  return {
    'time spent (seconds)': pageStart ? Math.round((Date.now() - pageStart) / 1000) : 0,
    '% scrolled': maxScroll,
  };
}

function pageName(path: string) {
  return path === '/' ? 'home' : path.replace(/^\//, '');
}

export async function trackPage(path: string) {
  if (path !== currentPath) {
    previousPath = currentPath;
    currentPath = path;
    pageStart = Date.now();
    maxScroll = 0;
    requestAnimationFrame(onScroll);
  }
  if (!getConsent()?.analytics || path === lastTracked) return;
  lastTracked = path;
  const m = await load();
  if (!m) return;
  m.track('page view', {
    path,
    url: location.origin + path,
    domain: location.hostname,
    'page title': document.title,
    language: document.documentElement.lang || undefined,
  });
  if (path === '/contact') m.track('contact page', { 'from page': previousPath ? pageName(previousPath) : 'direct' });
}

const SOCIAL: [RegExp, string][] = [
  [/linkedin\.com/i, 'linkedin'],
  [/behance\.net/i, 'behance'],
];

/** Where on the page a contact link sits. */
function placement(a: Element): string {
  if (a.closest('[data-placement]')) return a.closest('[data-placement]')!.getAttribute('data-placement')!;
  if (a.closest('.side')) return 'side tab';
  if (a.closest('.fover')) return 'menu';
  if (a.closest('header, .fnav')) return 'header';
  if (a.closest('footer, .sfoot-wrap')) return 'footer';
  if (location.pathname === '/' && a.closest('.tile')) return 'home tile';
  return 'page';
}

const isInternal = (href: string, path: string) => new RegExp(`^(https?://[^/]+)?${path}(/|$|\\?|#)`).test(href);

/** One document listener for CV links, contact links, About and social links. */
export function trackClicks(): () => void {
  window.addEventListener('scroll', onScroll, { passive: true });
  const onClick = (e: MouseEvent) => {
    const a = e.target instanceof Element ? e.target.closest('a') : null;
    const href = a?.getAttribute('href');
    if (!a || !href) return;
    const page = pageName(location.pathname);
    if (/\/cv\/[^/]+\.pdf($|\?)/i.test(href)) {
      track('download cv', { 'cv language': /_IT\.pdf/i.test(href) ? 'it' : 'en', 'from page': page, placement: placement(a), ...engagement() });
    } else if (isInternal(href, '/contact')) {
      track('contact banner', { 'from page': page, placement: placement(a), ...engagement() });
    } else if (isInternal(href, '/about')) {
      track('know more', { destination: 'about', 'from page': page, placement: placement(a), ...engagement() });
    } else {
      const social = SOCIAL.find(([re]) => re.test(href));
      if (social) track('know more', { destination: social[1], 'from page': page, placement: placement(a), ...engagement() });
    }
  };
  document.addEventListener('click', onClick, { capture: true });
  return () => {
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('click', onClick, { capture: true });
  };
}

export async function track(event: string, props?: Record<string, unknown>) {
  if (!getConsent()?.analytics) return;
  const m = await load();
  m?.track(event, props);
}
