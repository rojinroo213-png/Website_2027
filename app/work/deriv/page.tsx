import Deriv from '@/components/pages/Deriv';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/work/deriv');

export default function Page() {
  return (
    <>
      <JsonLd path="/work/deriv" />
      <Deriv />
    </>
  );
}
