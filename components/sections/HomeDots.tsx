'use client';

import DotPortrait from '@/components/site/DotPortrait';

/** The About portrait in dots for the home page tile. No photo reveal; the dots only move away from the pointer. */
export default function HomeDots() {
  return <DotPortrait alt="Rojin Rokhosh, drawn in dots" reveal={false} align="right" />;
}
