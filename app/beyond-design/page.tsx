import Beyond from '@/components/pages/Beyond';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/beyond-design');

export default function Page() {
  return (
    <>
      <JsonLd path="/beyond-design" />
      <Beyond />
    </>
  );
}
