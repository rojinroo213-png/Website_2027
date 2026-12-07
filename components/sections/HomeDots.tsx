'use client';

import DotPortrait from '@/components/site/DotPortrait';
import { useT } from '@/lib/i18n';

/** The About portrait in dots for the home page tile. No photo reveal; the dots only move away from the pointer. */
export default function HomeDots() {
  const t = useT();
  return <DotPortrait alt={t('Rojin Rokhosh, drawn in pixels')} reveal={false} align="right" />;
}
