import type { Metadata } from 'next';
import { CRUMB, trailOf } from './routes';

/*
 * Search and sharing data for every page: title, description, canonical URL,
 * Open Graph, breadcrumbs and schema.org structured data (JSON-LD).
 * Server-only data: nothing here is sent to the browser as JavaScript.
 */

export const SITE = 'https://rojinrokhosh.com';
export const NAME = 'Rojin Rokhosh';
export const EMAIL = 'rojinrookhosh@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/rojin-rokhosh/';
export const BEHANCE = 'https://www.behance.net/rojminographics';
const PORTRAIT = '/images/home/portrait.webp';

type PageInfo = { title: string; description: string; crumb: string; image?: string; parent?: string };

/** Main pages, by path. */
export const PAGES: Record<string, PageInfo> = {
  '/': {
    title: 'Rojin Rokhosh · Product Designer in Rome, Italy',
    description:
      'Rojin Rokhosh is a senior product designer in Rome, Italy. 8+ years of UX/UI, design systems and brand design for fintech, Web3, healthcare and retail.',
    crumb: 'Home',
    image: PORTRAIT,
  },
  '/about': {
    title: 'About Rojin Rokhosh · Senior Product Designer',
    description:
      'Experience, skills and tools of Rojin Rokhosh: 8+ years of product, UX/UI and brand design in four countries, for start-ups, agencies and clinics.',
    crumb: 'About',
    image: PORTRAIT,
  },
  '/portfolio': {
    title: 'Design Portfolio · 9 Case Studies by Rojin Rokhosh',
    description:
      'Nine case studies by Rojin Rokhosh: Web3 and fintech products, clinic and dental websites, beauty e-commerce and brand identities.',
    crumb: 'Portfolio',
    image: '/images/shared/cover-starcks.webp',
  },
  '/beyond-design': {
    title: 'Beyond Design · How Rojin Rokhosh Works and Thinks',
    description:
      'Rojin Rokhosh beyond the screen: what shapes her work, what she is learning now, the principles she designs by, and the running and cycling that help her think.',
    crumb: 'Beyond Design',
    image: PORTRAIT,
  },
  '/contact': {
    title: 'Contact Rojin Rokhosh · Product Designer for Hire',
    description:
      'Write to Rojin Rokhosh about a product, website or brand project. Senior product designer based in Rome, Italy, open to new projects and roles.',
    crumb: 'Contact',
    image: PORTRAIT,
  },
  '/privacy': {
    title: 'Privacy and Cookie Policy · Rojin Rokhosh',
    description:
      'How rojinrokhosh.com uses personal data: the contact form, Mixpanel analytics only with consent, the language cookie, and your rights under the GDPR.',
    crumb: 'Privacy and cookies',
  },
};

type ProjectInfo = PageInfo & { name: string; about: string; dates?: string };

/** Case studies, by slug, in portfolio order. */
export const PROJECTS: Record<string, ProjectInfo> = {
  starcks: {
    name: 'Starcks',
    title: 'Starcks: Web3 Fantasy Football App',
    description:
      'How Rojin Rokhosh, sole designer at Starcks.io, designed THE GAME, a mobile Web3 fantasy football app, with its brand, design system and brand book.',
    crumb: 'Starcks',
    image: '/images/shared/cover-starcks.webp',
    about: 'Product design, brand and design system',
    dates: '2023/2025',
  },
  mellow: {
    name: 'Mellow PMU',
    title: 'Mellow PMU: Permanent Make-up Brand Identity',
    description:
      'Brand identity for Mellow PMU, a permanent make-up studio in Rome and Milan: the founder as a Bratz-style logo, colours, type, social media and web.',
    crumb: 'Mellow PMU',
    image: '/images/shared/cover-mellow.webp',
    about: 'Brand identity and logo design',
    dates: '2025',
  },
  lumen: {
    name: 'Lumen',
    title: 'Lumen: Logo Design for a Consulting Firm',
    description:
      'Logo design for Lumen, a strategic consulting firm between Africa and Italy, where the m becomes a glowing filament. Three proposals, colours and type.',
    crumb: 'Lumen',
    image: '/images/portfolio/cover-lumen.webp',
    about: 'Logo design and brand direction',
  },
  miya: {
    name: 'Miya Medicina Estetica',
    title: 'Miya Medicina Estetica: Clinic Branding',
    description:
      'Brand identity for Miya Medicina Estetica, an aesthetic medicine clinic, where a small leaf replaces the I. Logo, identity, social media and website.',
    crumb: 'Miya Medicina Estetica',
    image: '/images/shared/miya-reception.webp',
    about: 'Brand identity, social media and web design',
  },
  alibrandi: {
    name: 'Studio Alibrandi',
    title: 'Studio Alibrandi: Dental Website Design',
    description:
      'Website design for Studio Alibrandi, a dental studio in Rome since 1985: one template for ten treatments, a design system and the developer handoff.',
    crumb: 'Studio Alibrandi',
    image: '/images/portfolio/cover-alibrandi.webp',
    about: 'Website design and design system',
  },
  giorgelle: {
    name: 'Giorgelle',
    title: 'Giorgelle: Beauty E-commerce Website Design',
    description:
      'E-commerce design for Giorgelle, six beauty stores in the Castelli Romani: a multi-brand catalogue, the store network, a loyalty programme and a design system.',
    crumb: 'Giorgelle',
    image: '/images/shared/cover-giorgelle.webp',
    about: 'E-commerce design and design system',
  },
  aura: {
    name: 'Aura Medical Clinic',
    title: 'Aura Medical Clinic: Brand and Website',
    description:
      'Aura Medical Clinic in Rome, from zero to live: brand identity, a social media system, the website design and the Webflow build, by Rojin Rokhosh.',
    crumb: 'Aura Medical Clinic',
    image: '/images/portfolio/cover-aura.webp',
    about: 'Brand identity, web design and Webflow development',
  },
  deriv: {
    name: 'Deriv',
    title: 'Deriv: Fintech Rebrand and Visual Design',
    description:
      'Binary.com becomes Deriv: brand book, secondary palette, icons, illustrations, website UI and marketing design, in a team of 21 designers.',
    crumb: 'Deriv',
    image: '/images/portfolio/cover-deriv.webp',
    about: 'Rebrand, product and visual design',
    dates: '2019/2021',
  },
  safarestan: {
    name: 'Safarestan',
    title: 'Safarestan: Travel Booking UX/UI Redesign',
    description:
      'Redesign of the Safarestan travel website and app: home, search results, passenger details and profile, with clear prices and new marketing visuals.',
    crumb: 'Safarestan',
    image: '/images/portfolio/cover-safarestan.webp',
    about: 'UX/UI design for web and app',
    dates: '2018/2019',
  },
};

export const projectPath = (slug: string) => `/work/${slug}`;

/** Every indexable path, for the sitemap and llms.txt. */
export const ALL_PATHS = [...Object.keys(PAGES), ...Object.keys(PROJECTS).map(projectPath)];

function info(path: string): PageInfo {
  const slug = path.startsWith('/work/') ? path.slice(6) : '';
  const p = slug ? PROJECTS[slug] : PAGES[path];
  if (!p) throw new Error(`No SEO data for ${path}`);
  return slug ? { ...p, parent: '/portfolio' } : p;
}

/** Title, description, canonical and sharing tags for one path. */
export function pageMetadata(path: string): Metadata {
  const p = info(path);
  const image = p.image ?? PORTRAIT;
  return {
    title: { absolute: path.startsWith('/work/') ? `${p.title} · ${NAME}` : p.title },
    description: p.description,
    alternates: { canonical: path },
    openGraph: {
      type: path === '/' ? 'website' : 'article',
      url: path,
      siteName: NAME,
      title: p.title,
      description: p.description,
      locale: 'en_GB',
      alternateLocale: ['it_IT'],
      images: [{ url: image, alt: p.crumb === 'Home' ? NAME : `${p.crumb} · ${NAME}` }],
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [image] },
  };
}

/** The trail from Home to the path, as [name, path] pairs. */
export function trail(path: string): [string, string][] {
  info(path);
  return trailOf(path);
}

const PERSON_ID = `${SITE}/#person`;
const BUSINESS_ID = `${SITE}/#business`;
const WEBSITE_ID = `${SITE}/#website`;

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: NAME,
  jobTitle: 'Senior Product Designer',
  url: SITE,
  image: SITE + PORTRAIT,
  email: `mailto:${EMAIL}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Rome', addressRegion: 'Lazio', addressCountry: 'IT' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Sapienza University of Rome' },
  knowsAbout: ['Product design', 'UX design', 'UI design', 'Design systems', 'Brand identity', 'Web design'],
  knowsLanguage: ['en', 'it'],
  sameAs: [LINKEDIN, BEHANCE],
};

const business = {
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: `${NAME}, Product Design`,
  description: 'Product, UX/UI, website and brand design for start-ups, clinics and retail.',
  url: SITE,
  image: SITE + PORTRAIT,
  logo: `${SITE}/icon-512.png`,
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Rome', addressRegion: 'Lazio', addressCountry: 'IT' },
  areaServed: { '@type': 'Country', name: 'Italy' },
  founder: { '@id': PERSON_ID },
  knowsLanguage: ['en', 'it'],
  sameAs: [LINKEDIN, BEHANCE],
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE,
  name: NAME,
  inLanguage: ['en', 'it'],
  publisher: { '@id': PERSON_ID },
};

function breadcrumbs(path: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail(path).map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + (p === '/' ? '' : p) })),
  };
}

/** The JSON-LD graph for one path. */
export function structuredData(path: string): object {
  const graph: object[] = [];
  if (path === '/') graph.push(website, person, business);
  else {
    graph.push(breadcrumbs(path));
    if (path === '/about') graph.push({ '@type': 'ProfilePage', url: SITE + path, mainEntity: person });
    if (path === '/contact') graph.push({ '@type': 'ContactPage', url: SITE + path, about: { '@id': BUSINESS_ID } }, business, person);
    if (path.startsWith('/work/')) {
      const p = PROJECTS[path.slice(6)];
      graph.push({
        '@type': 'CreativeWork',
        name: p.name,
        headline: p.title,
        description: p.description,
        url: SITE + path,
        image: SITE + p.image,
        about: p.about,
        ...(p.dates ? { temporalCoverage: p.dates } : {}),
        creator: { '@id': PERSON_ID },
        isPartOf: { '@id': WEBSITE_ID },
      });
    }
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// Keep the names in lib/routes.ts and here in step.
for (const path of ALL_PATHS) {
  if (CRUMB[path] !== info(path).crumb) throw new Error(`Breadcrumb name differs for ${path}`);
}
