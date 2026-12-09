import Safarestan from '@/components/pages/Safarestan';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/work/safarestan');

export default function Page() {
  return (
    <>
      <JsonLd path="/work/safarestan" />
      <Safarestan />
    </>
  );
}
