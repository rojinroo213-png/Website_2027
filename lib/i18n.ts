'use client';

/*
 * Two languages: English (source) and Italian.
 *
 * On a first visit the language follows the browser (Italian browsers get
 * Italian). When the visitor picks a language with the switch, the choice is
 * kept in the cookie `rr-lang` for one year and decides the language on every
 * later visit. It is a preference cookie the visitor sets on purpose, so it
 * does not need analytics consent.
 *
 * Text is written in English in the code; t() returns the Italian text from
 * lib/it.json when the language is Italian.
 */

import { useSyncExternalStore } from 'react';
import IT from './it.json';

export type Lang = 'en' | 'it';
const COOKIE = 'rr-lang';
const dict = IT as Record<string, string>;
const listeners = new Set<() => void>();
let current: Lang | null = null;

function readCookie(): Lang | null {
  const m = document.cookie.match(/(?:^|;\s*)rr-lang=(en|it)/);
  return m ? (m[1] as Lang) : null;
}

function detect(): Lang {
  const c = readCookie();
  if (c) return c;
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  return langs.some((l) => /^it\b/i.test(l || '')) ? 'it' : 'en';
}

export function getLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  if (!current) {
    current = detect();
    document.documentElement.lang = current;
  }
  return current;
}

export function setLang(lang: Lang) {
  current = lang;
  document.cookie = `${COOKIE}=${lang}; Max-Age=31536000; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
  document.documentElement.lang = lang;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getLang, () => 'en');
}

/** Translate an English string for the current language. Non-strings pass through. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- returns its input type for non-strings
export function translate(lang: Lang, s: unknown): any {
  if (lang === 'en' || typeof s !== 'string') return s;
  const key = s.trim();
  const hit = dict[key];
  if (hit === undefined) return s;
  if (key === s) return hit;
  const lead = s.slice(0, s.indexOf(key)), trail = s.slice(s.indexOf(key) + key.length);
  return lead + hit + trail;
}

/** Hook: returns t(), bound to the current language. */
export function useT() {
  const lang = useLang();
  return (s: unknown) => translate(lang, s);
}

/** The CV PDF for a language. */
export function cvHref(lang: Lang): string {
  return lang === 'it' ? '/cv/Rojin_Rokhosh_CV_IT.pdf' : '/cv/Rojin_Rokhosh_CV_EN.pdf';
}
