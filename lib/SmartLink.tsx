'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';

/** next/link for pages; a plain link that opens in a new tab for files (the CV PDFs) and other sites. */
export default function SmartLink({ href, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  if (/\.pdf$|^https?:|^mailto:/.test(href)) {
    const { prefetch: _p, replace: _r, scroll: _s, ...a } = rest as Record<string, unknown>;
    void _p; void _r; void _s;
    return <a href={href} target="_blank" rel="noopener" {...(a as object)} />;
  }
  return <Link href={href} {...rest} />;
}
