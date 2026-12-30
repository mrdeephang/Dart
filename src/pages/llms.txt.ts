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

  const lines = [
    '# Learn Dart',
    '',
    '> Comprehensive interactive documentation for learning Dart programming and Flutter fundamentals.',
    '',
    `- Full text bundle: ${new URL('/llms-full.txt', base).href}`,
    '',
    '## Lessons',
    '',
    ...sorted.map((entry) => {
      const desc = entry.data.description ? `: ${entry.data.description}` : '';
      return `- [${entry.data.title}](${toUrl(entry.id, base)})${desc}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
