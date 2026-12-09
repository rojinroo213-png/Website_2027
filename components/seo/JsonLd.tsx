import { structuredData } from '@/lib/seo';

/** Structured data for search engines, rendered on the server. */
export default function JsonLd({ path }: { path: string }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(path)).replace(/</g, '\\u003c') }}
    />
  );
}
