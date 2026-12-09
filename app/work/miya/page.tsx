import Miya from '@/components/pages/Miya';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/work/miya');

export default function Page() {
  return (
    <>
      <JsonLd path="/work/miya" />
      <Miya />
    </>
  );
}
