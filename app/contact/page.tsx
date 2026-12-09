import Contact from '@/components/pages/Contact';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/contact');

export default function Page() {
  return (
    <>
      <JsonLd path="/contact" />
      <Contact />
    </>
  );
}
