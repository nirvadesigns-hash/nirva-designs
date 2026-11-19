import { getCollection } from 'astro:content';

export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export async function getPosts() {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });

export const postCategoryLabel: Record<string, string> = {
  residential: 'Custom Homes',
  'duplex-townhouses': 'Duplex & Townhouses',
  childcare: 'Childcare',
  interiors: 'Interiors',
  planning: 'Planning & approvals',
  design: 'Design ideas',
  news: 'Studio news',
};

export const statusLabel: Record<string, string> = {
  completed: 'Completed',
  'under-construction': 'Under construction',
  approved: 'Approved',
  'in-design': 'In design',
};
