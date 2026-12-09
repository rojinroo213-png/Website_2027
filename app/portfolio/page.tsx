import Portfolio from '@/components/pages/Portfolio';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/portfolio');

export default function Page() {
  return (
    <>
      <JsonLd path="/portfolio" />
      <Portfolio />
    </>
  );
}
