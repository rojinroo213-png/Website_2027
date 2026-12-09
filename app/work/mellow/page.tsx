import Mellow from '@/components/pages/Mellow';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/work/mellow');

export default function Page() {
  return (
    <>
      <JsonLd path="/work/mellow" />
      <Mellow />
    </>
  );
}
