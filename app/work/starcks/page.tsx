import Starcks from '@/components/pages/Starcks';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/work/starcks');

export default function Page() {
  return (
    <>
      <JsonLd path="/work/starcks" />
      <Starcks />
    </>
  );
}
