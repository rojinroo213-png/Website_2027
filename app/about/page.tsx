import type { Metadata } from 'next';
import PageAbout from '@/components/pages/About';

export const metadata: Metadata = { title: 'About' };

export default function Page() {
  return <PageAbout />;
}
