import { jsonLdString, pageSeo } from './src/lib/seo.js';

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

function replaceMeta(html, attr, key, content) {
  const pattern = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, 'i');
  if (!content) return html.replace(new RegExp(`\\s*<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`, 'i'), '');
  if (pattern.test(html)) return html.replace(pattern, `$1${escapeAttr(content)}$2`);
  return html.replace(
    '</head>',
    `  <meta ${attr}="${key}" content="${escapeAttr(content)}" />\n</head>`,
  );
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const seo = pageSeo(url.pathname);
  const index = await fetch(new URL('/index.html', url.origin));
  let html = await index.text();

  html = html.replace(/(<title>)[\s\S]*?(<\/title>)/i, `$1${escapeAttr(seo.title)}$2`);
  html = replaceMeta(html, 'name', 'description', seo.description);
  html = replaceMeta(html, 'name', 'robots', seo.robots);
  html = replaceMeta(html, 'property', 'og:title', seo.title);
  html = replaceMeta(html, 'property', 'og:description', seo.description);
  html = replaceMeta(html, 'property', 'og:url', seo.canonical);
  html = replaceMeta(html, 'property', 'og:type', seo.type);
  html = replaceMeta(html, 'property', 'og:image', seo.image);
  html = replaceMeta(html, 'name', 'twitter:title', seo.title);
  html = replaceMeta(html, 'name', 'twitter:description', seo.description);
  html = replaceMeta(html, 'name', 'twitter:image', seo.image);
  html = replaceMeta(html, 'property', 'og:video', seo.video);
  html = replaceMeta(html, 'property', 'og:video:type', seo.video ? 'video/mp4' : '');
  html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${escapeAttr(seo.canonical)}$2`);

  const json = jsonLdString(seo.jsonLd);
  if (json) {
    if (html.includes('id="seo-jsonld"')) {
      html = html.replace(/(<script\s+type="application\/ld\+json"\s+id="seo-jsonld">)[\s\S]*?(<\/script>)/i, `$1${json}$2`);
    } else {
      html = html.replace('</head>', `  <script type="application/ld+json" id="seo-jsonld">${json}</script>\n</head>`);
    }
  } else {
    html = html.replace(/\s*<script\s+type="application\/ld\+json"\s+id="seo-jsonld">[\s\S]*?<\/script>/i, '');
  }

  return new Response(html, {
    status: seo.status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
      'x-robots-tag': seo.robots,
    },
  });
}

export const config = {
  matcher: ['/((?!assets/|.*\\..*).*)'],
};
