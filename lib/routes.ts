/* Page names for breadcrumbs, shared by the visible trail and the structured data. */

export const CRUMB: Record<string, string> = {
  '/': 'Home',
  '/about': 'About',
  '/portfolio': 'Portfolio',
  '/beyond-design': 'Beyond Design',
  '/contact': 'Contact',
  '/privacy': 'Privacy and cookies',
  '/work/starcks': 'Starcks',
  '/work/mellow': 'Mellow PMU',
  '/work/lumen': 'Lumen',
  '/work/miya': 'Miya Medicina Estetica',
  '/work/alibrandi': 'Studio Alibrandi',
  '/work/giorgelle': 'Giorgelle',
  '/work/aura': 'Aura Medical Clinic',
  '/work/deriv': 'Deriv',
  '/work/safarestan': 'Safarestan',
};

/** The trail from Home to a known path, as [name, path] pairs; empty for unknown paths. */
export function trailOf(path: string): [string, string][] {
  if (!(path in CRUMB)) return [];
  if (path === '/') return [['Home', '/']];
  const out: [string, string][] = [['Home', '/']];
  if (path.startsWith('/work/')) out.push([CRUMB['/portfolio'], '/portfolio']);
  out.push([CRUMB[path], path]);
  return out;
}
