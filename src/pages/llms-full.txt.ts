import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

function toUrl(id: string, base: URL): string {
  const clean = id.replace(/\.(md|mdx)$/, '').replace(/(^|\/)index$/, '');
  return new URL(clean ? `/${clean}/` : '/', base).href;
}

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://learn-dart.vercel.app');
  const docs = await getCollection('docs');
  const sorted = docs
    .filter((d) => d.id !== '404' && d.id !== '404.md')
    .sort((a, b) => a.id.localeCompare(b.id));

  const sections = sorted.map((entry) => {
    const body = (entry.body ?? '').trim();
    return `# ${entry.data.title}\nSource: ${toUrl(entry.id, base)}\n\n${body}`;
  });

  return new Response(sections.join('\n\n---\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
