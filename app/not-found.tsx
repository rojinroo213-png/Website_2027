import type { Metadata } from 'next';

// Next.js adds the noindex robots tag to 404 responses by itself.
import NotFoundView from '@/components/pages/NotFound';

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found (404) · Rojin Rokhosh' },
  description: 'This page does not exist on rojinrokhosh.com. Go back home, see the portfolio or get in touch.',
};

export default function NotFound() {
  return <NotFoundView />;
}
