import Alibrandi from '@/components/pages/Alibrandi';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/work/alibrandi');

export default function Page() {
  return (
    <>
      <JsonLd path="/work/alibrandi" />
      <Alibrandi />
    </>
  );
}
