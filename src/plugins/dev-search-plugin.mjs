import fs from 'node:fs/promises';
import path from 'node:path';

async function collectMarkdownFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectMarkdownFiles(full)));
    } else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) {
      files.push(full);
    }
  }
  return files;
}

function parseDoc(relPath, raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fm = match ? match[1] : '';
  const body = match ? match[2] : normalized;

  const titleMatch = fm.match(/^title:\s*(.+)$/m);
  const descMatch = fm.match(/^description:\s*(.+)$/m);

  const unquote = (v) => {
    const s = v.trim();
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      try {
        return s.startsWith('"') ? JSON.parse(s) : s.slice(1, -1);
      } catch {
        return s.slice(1, -1);
      }
    }
    return s;
  };

  const title = titleMatch ? unquote(titleMatch[1]) : relPath;
  const description = descMatch ? unquote(descMatch[1]) : '';
  const cleanBody = body
    .replace(/^import\s+.*$/gm, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`>\[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const slug = relPath
    .replace(/\.(md|mdx)$/, '')
    .replace(/(^|\/)index$/, '');
  const url = slug ? `/${slug}/` : '/';

  return { title, description, url, body: cleanBody.slice(0, 1200) };
}

/**
 * Vite dev-only middleware serving `/_dev-search.json` so search works during `astro dev`.
 * Produces zero files or overhead in production builds.
 */
export function devSearchPlugin() {
  return {
    name: 'learn-dart-dev-search',
    configureServer(server) {
      server.middlewares.use('/_dev-search.json', async (_req, res) => {
        try {
          const docsRoot = path.resolve(process.cwd(), 'src/content/docs');
          const files = await collectMarkdownFiles(docsRoot);
          const docs = await Promise.all(
            files
              .filter((f) => path.basename(f) !== '404.md')
              .map(async (file) => {
                const rel = path.relative(docsRoot, file).split(path.sep).join('/');
                const raw = await fs.readFile(file, 'utf8');
                return parseDoc(rel, raw);
              }),
          );
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify(docs));
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: String(err) }));
        }
      });
    },
  };
}
