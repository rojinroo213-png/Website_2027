import Privacy from '@/components/pages/Privacy';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/privacy');

export default function Page() {
  return (
    <>
      <JsonLd path="/privacy" />
      <Privacy />
    </>
  );
}
