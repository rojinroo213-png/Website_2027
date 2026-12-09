import Giorgelle from '@/components/pages/Giorgelle';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/work/giorgelle');

export default function Page() {
  return (
    <>
      <JsonLd path="/work/giorgelle" />
      <Giorgelle />
    </>
  );
}
