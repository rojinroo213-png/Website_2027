import Aura from '@/components/pages/Aura';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/work/aura');

export default function Page() {
  return (
    <>
      <JsonLd path="/work/aura" />
      <Aura />
    </>
  );
}
