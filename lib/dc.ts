'use client';

import { useState } from 'react';
import { cvHref, getLang } from './i18n';

/**
 * Small state base class used by the page components. Each page keeps the
 * logic class from the design mockup: renderVals() reads this.state and
 * returns the values the markup needs; setState() merges a patch.
 */
export class DCLogic {
  props: any = {};
  state: any = {};
  setState: (patch: any) => void = () => {};
  renderVals(): any {
    return {};
  }
}

export function useLogic<T extends DCLogic>(Ctor: new () => T): any {
  const [state, setState] = useState<any>({});
  const logic = new Ctor();
  logic.state = state;
  logic.setState = (patch: any) => setState((s: any) => ({ ...s, ...patch }));
  return logic.renderVals();
}

/** Template truthiness: the mockup passes some flags as the strings 'true' and 'false'. */
export function on(value: unknown): boolean {
  return !!value && value !== 'false';
}

const ROUTES: Record<string, string> = {
  Main: '/',
  About: '/about',
  Contact: '/contact',
  Beyond: '/beyond-design',
  Privacy: '/privacy',
  Portfolio: '/portfolio',
  Starcks: '/work/starcks',
  Mellow: '/work/mellow',
  Lumen: '/work/lumen',
  Miya: '/work/miya',
  Alibrandi: '/work/alibrandi',
  Giorgelle: '/work/giorgelle',
  Aura: '/work/aura',
  Deriv: '/work/deriv',
  Safarestan: '/work/safarestan',
};

/** Maps a mockup link such as "Starcks.dc.html" to its route. */
export function route(href: string): string {
  if (href === 'cv') return cvHref(getLang());
  const m = /^(\w+)\.dc\.html$/.exec(href || '');
  return m ? ROUTES[m[1]] ?? '/' : href || '#';
}
