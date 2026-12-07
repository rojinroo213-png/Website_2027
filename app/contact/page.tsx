import type { Metadata } from 'next';
import PageContact from '@/components/pages/Contact';

export const metadata: Metadata = { title: 'Contact' };

export default function Page() {
  return <PageContact />;
}
