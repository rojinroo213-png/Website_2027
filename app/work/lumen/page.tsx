import Lumen from '@/components/pages/Lumen';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/work/lumen');

export default function Page() {
  return (
    <>
      <JsonLd path="/work/lumen" />
      <Lumen />
    </>
  );
}
