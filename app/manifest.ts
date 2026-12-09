import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Rojin Rokhosh, Product Designer',
    short_name: 'Rojin Rokhosh',
    description: 'Portfolio of Rojin Rokhosh, senior product designer in Rome, Italy.',
    start_url: '/',
    display: 'browser',
    background_color: '#0d0d0d',
    theme_color: '#0d0d0d',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
