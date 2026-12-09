import PageAbout from '@/components/pages/About';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/about');

export default function Page() {
  return (
    <>
      <JsonLd path="/about" />
      <PageAbout />
    </>
  );
}
