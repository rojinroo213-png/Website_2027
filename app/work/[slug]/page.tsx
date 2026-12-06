import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata(props: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const p = projects[slug];
  return p ? { title: p.title, description: p.description } : {};
}

export default async function Page(props: PageProps<'/work/[slug]'>) {
  const { slug } = await props.params;
  const p = projects[slug];
  if (!p) notFound();
  const Component = p.component;
  return <Component />;
}
