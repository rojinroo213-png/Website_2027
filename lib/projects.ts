import type { ComponentType } from 'react';
import Alibrandi from '@/components/pages/Alibrandi';
import Aura from '@/components/pages/Aura';
import Deriv from '@/components/pages/Deriv';
import Giorgelle from '@/components/pages/Giorgelle';
import Lumen from '@/components/pages/Lumen';
import Mellow from '@/components/pages/Mellow';
import Miya from '@/components/pages/Miya';
import Safarestan from '@/components/pages/Safarestan';
import Starcks from '@/components/pages/Starcks';

type Project = { title: string; description: string; component: ComponentType };

export const projects: Record<string, Project> = {
  starcks: { title: 'Starcks', description: 'Turning football fandom into a digital economy.', component: Starcks },
  mellow: { title: 'Mellow PMU', description: 'A permanent make-up brand with a Bratz attitude.', component: Mellow },
  lumen: { title: 'Lumen', description: 'A logo where the m becomes a filament of light.', component: Lumen },
  miya: { title: 'Miya Medicina Estetica', description: 'A calm clinic identity where a leaf becomes the I.', component: Miya },
  alibrandi: { title: 'Studio Alibrandi', description: 'A dental studio since 1985, in one calm digital experience.', component: Alibrandi },
  giorgelle: { title: 'Giorgelle', description: 'Six beauty stores, one confident digital identity.', component: Giorgelle },
  aura: { title: 'Aura Medical Clinic', description: 'Building trust for a modern aesthetic clinic.', component: Aura },
  deriv: { title: 'Deriv', description: 'Rebranding a trading pioneer for a new era.', component: Deriv },
  safarestan: { title: 'Safarestan', description: 'Simplifying travel booking in a crowded market.', component: Safarestan },
};
