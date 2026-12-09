import Home from '@/components/pages/Main';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/');

export default function Page() {
  return (
    <>
      <JsonLd path="/" />
      <Home />
    </>
  );
}
