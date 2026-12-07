import type { Metadata } from 'next';
import PagePrivacy from '@/components/pages/Privacy';

export const metadata: Metadata = { title: 'Privacy and cookies' };

export default function Page() {
  return <PagePrivacy />;
}
