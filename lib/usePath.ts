'use client';

import { usePathname } from 'next/navigation';

/** The current route path, such as "/work/aura". */
export function usePath(): string {
  return (usePathname() || '/').replace(/\/+$/, '') || '/';
}
