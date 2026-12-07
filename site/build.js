// Builds the six priority SEO pages, sitemap.xml and robots.txt from content/pages.json.
// Usage: node site/build.js            (writes into site/dist)
// No dependencies. Node 18+.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'pages.json'), 'utf8'));
const { site } = data;

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function jsonLd(page) {
  const graphs = [
    {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      description: site.tagline
    },
    {
      '@type': 'WebPage',
      name: page.title,
      description: page.description,
      url: site.url + page.path
    }
  ];
  if (page.faqs && page.faqs.length) {
    graphs.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graphs }, null, 2);
}

function renderPage(page) {
  const canonical = site.url + page.path;
  const steps = page.workflow.map((s, i) => `<li><span class="n">${i + 1}</span>${esc(s)}</li>`).join('\n        ');
  const faqs = page.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n      ');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <link rel="canonical" href="${esc(canonical)}">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <link rel="stylesheet" href="/assets/site.css">
  <script type="application/ld+json">
${jsonLd(page)}
  </script>
</head>
<body>
  <header class="top">
    <a class="brand" href="/">${esc(site.name)}</a>
    <nav><a href="${esc(site.auditPath)}" class="btn small">Free AI audit</a></nav>
  </header>
  <main>
    <section class="hero">
      <h1>${esc(page.h1)}</h1>
      <p class="lead">${esc(page.intro)}</p>
      <p><a class="btn" href="${esc(site.auditPath)}">Book your free AI audit</a></p>
    </section>
    <section>
      <h2>The problem</h2>
      <p>${esc(page.problem)}</p>
    </section>
    <section>
      <h2>How the workflow runs</h2>
      <ol class="steps">
        ${steps}
      </ol>
    </section>
    <section>
      <h2>Example</h2>
      <p>${esc(page.example)}</p>
    </section>
    <section>
      <h2>What it costs</h2>
      <p>${esc(page.cost)}</p>
    </section>
    <section>
      <h2>Frequently asked questions</h2>
      ${faqs}
    </section>
    <section class="cta">
      <h2>See what automation would save your team</h2>
      <p>${esc(site.partner)}.</p>
      <p><a class="btn" href="${esc(site.auditPath)}">Book your free AI audit</a></p>
    </section>
  </main>
  <footer>
    <p>${esc(site.name)} · <a href="/privacy">Privacy</a> · Unsubscribe links are included in every marketing email.</p>
  </footer>
</body>
</html>
`;
}

function renderSitemap(pages) {
  const urls = ['/', ...pages.map((p) => p.path)].map((p) => `  <url><loc>${site.url}${p}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

// Strict policy: same-origin only, no inline scripts or styles, no framing.
// JSON-LD blocks are type application/ld+json, which browsers do not execute, so they are allowed.
const CSP = "default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'";

const SECURITY_HEADERS = {
  'Content-Security-Policy': CSP,
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Cross-Origin-Opener-Policy': 'same-origin'
};

// _headers works on Netlify and Cloudflare Pages; vercel.json covers Vercel.
function renderHeadersFile() {
  const lines = ['/*'];
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) lines.push(`  ${k}: ${v}`);
  return lines.join('\n') + '\n';
}

function renderVercelConfig() {
  return JSON.stringify({
    headers: [{
      source: '/(.*)',
      headers: Object.entries(SECURITY_HEADERS).map(([key, value]) => ({ key, value }))
    }]
  }, null, 2) + '\n';
}

const ROBOTS = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;

const PRIVACY = {
  path: '/privacy',
  title: 'Privacy Policy | Auredux',
  description: 'How Auredux collects, uses and protects personal data.',
  h1: 'Privacy policy',
  body: [
    'This page is a draft. It must be reviewed by a qualified adviser before publication.',
    'We collect only the details you give us through forms, the free audit booking, and email replies. We use them to respond to your enquiry and to run the audit or pilot you asked for.',
    'Marketing email is sent only where there is a lawful basis. Every message includes an unsubscribe link, and opt-outs are respected immediately.',
    'Contact: [BUSINESS NAME], [POSTAL ADDRESS], [CONTACT EMAIL].'
  ]
};

function renderPrivacy() {
  const paras = PRIVACY.body.map((p) => `<p>${esc(p)}</p>`).join('\n      ');
  return renderPage({
    path: PRIVACY.path, title: PRIVACY.title, description: PRIVACY.description,
    h1: PRIVACY.h1, intro: '', problem: '', workflow: [], example: '', cost: '', faqs: []
  }).replace(/<section class="hero">[\s\S]*?<\/section>\s*<section>\s*<h2>The problem<\/h2>[\s\S]*?<\/section>\s*<section>\s*<h2>How the workflow runs<\/h2>[\s\S]*?<\/section>\s*<section>\s*<h2>Example<\/h2>[\s\S]*?<\/section>\s*<section>\s*<h2>What it costs<\/h2>[\s\S]*?<\/section>\s*<section>\s*<h2>Frequently asked questions<\/h2>[\s\S]*?<\/section>/,
    `<section class="hero"><h1>${esc(PRIVACY.h1)}</h1>\n      ${paras}\n    </section>`);
}

function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  for (const page of data.pages) {
    const file = path.join(OUT, page.path, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, renderPage(page), 'utf8');
  }
  fs.mkdirSync(path.join(OUT, 'privacy'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'privacy', 'index.html'), renderPrivacy(), 'utf8');
  fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'assets', 'site.css'), path.join(OUT, 'assets', 'site.css'));
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), renderSitemap(data.pages), 'utf8');
  fs.writeFileSync(path.join(OUT, 'robots.txt'), ROBOTS, 'utf8');
  fs.writeFileSync(path.join(OUT, '_headers'), renderHeadersFile(), 'utf8');
  fs.writeFileSync(path.join(OUT, 'vercel.json'), renderVercelConfig(), 'utf8');
  console.log(`Built ${data.pages.length} pages into ${OUT}`);
}

if (require.main === module) main();

module.exports = { renderPage, renderSitemap, jsonLd, esc };
