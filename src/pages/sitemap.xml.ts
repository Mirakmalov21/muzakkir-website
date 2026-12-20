import type { APIRoute } from 'astro';
import { LANGS, homePath } from '../i18n';

// Har bir til — alohida sahifa; har biri boşqa tillardagi nusxalarini körsatadi (hreflang).
export const GET: APIRoute = ({ site }) => {
  const alternates = LANGS.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${new URL(homePath(l), site)}"/>`,
  )
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${new URL('/', site)}"/>`)
    .join('\n');
  const urls = LANGS.map((l) => `  <url>\n    <loc>${new URL(homePath(l), site)}</loc>\n${alternates}\n  </url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
