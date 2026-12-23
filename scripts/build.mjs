// Builds a self-contained static site into dist/. Set SITE_URL=https://host/path/ for absolute social-preview URLs.
import { build, context } from 'esbuild';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const dev = process.argv.includes('--dev');
const options = {
  entryPoints: ['src/main.tsx'], bundle: true, outdir: 'dist', write: false, format: 'iife', target: 'es2020',
  jsx: 'automatic', minify: !dev, legalComments: 'none',
  define: { 'process.env.NODE_ENV': JSON.stringify(dev ? 'development' : 'production') },
};

async function emit(result) {
  const out = (ext) => result.outputFiles.find((f) => f.path.endsWith(ext)).text;
  const favicon = 'data:image/svg+xml,' + encodeURIComponent((await readFile('public/favicon.svg', 'utf8')).trim());
  const html = (await readFile('index.html', 'utf8'))
    .replaceAll('%SITE_URL%', () => process.env.SITE_URL ?? './')
    .replace('%CANONICAL%', () => (process.env.SITE_URL ? `<link rel="canonical" href="${process.env.SITE_URL}">` : ''))
    .replace('%FAVICON%', () => favicon)
    .replace('%CSS%', () => out('.css'))
    .replace('%JS%', () => out('.js').replace(/<\/script/gi, '<\\/script'));
  await mkdir('dist', { recursive: true });
  await cp('public', 'dist', { recursive: true });
  await writeFile('dist/index.html', html);
  const site = process.env.SITE_URL;
  if (site) {
    // Hash routes are one document to crawlers, so the sitemap lists the root only.
    await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}</loc></url></urlset>\n`);
  }
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}sitemap.xml\n` : ''}`);
  console.log(`dist/index.html ${(html.length / 1024).toFixed(0)} KB`);
}

await rm('dist', { recursive: true, force: true });
if (dev) {
  const ctx = await context({ ...options, plugins: [{ name: 'emit', setup: (b) => b.onEnd((r) => { if (!r.errors.length) return emit(r); }) }] });
  await ctx.watch();
  const { createServer } = await import('node:http');
  createServer(async (_req, res) => {
    try { res.setHeader('content-type', 'text/html; charset=utf-8'); res.end(await readFile('dist/index.html')); }
    catch { res.statusCode = 503; res.end('Building, reload in a moment.'); }
  }).listen(5173, () => console.log('http://localhost:5173  (reload after edits)'));
} else {
  await emit(await build(options));
}
