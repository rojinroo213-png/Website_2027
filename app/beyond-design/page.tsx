import type { Metadata } from 'next';
import PageBeyond from '@/components/pages/Beyond';

export const metadata: Metadata = { title: 'Beyond Design' };

export default function Page() {
  return <PageBeyond />;
}
