import type { Metadata } from 'next';
import Portfolio from '@/components/pages/Portfolio';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Nine projects across fintech, Web3, healthcare and brand.',
};

export default function Page() {
  return <Portfolio />;
}
