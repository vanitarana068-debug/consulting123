// Checks the built site and automation specs. Exits 1 on any failure.
// Placeholders are reported as warnings: they must be filled before anything is sent.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'site', 'dist');
const errors = [];
const warnings = [];

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// 1. Site: every internal href/src points at a file that exists in dist.
if (!fs.existsSync(DIST)) {
  errors.push('site/dist missing: run npm run build first');
} else {
  const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const titles = [...html.matchAll(/<title>([^<]*)<\/title>/g)];
    if (titles.length !== 1) errors.push(`${path.relative(DIST, file)}: expected one <title>`);
    const desc = html.match(/<meta name="description" content="([^"]*)"/);
    if (!desc) errors.push(`${path.relative(DIST, file)}: missing meta description`);
    else if (desc[1].length > 160) warnings.push(`${path.relative(DIST, file)}: description ${desc[1].length} chars (>160)`);
    if (titles[0] && titles[0][1].length > 60) warnings.push(`${path.relative(DIST, file)}: title ${titles[0][1].length} chars (>60)`);
    for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
      const target = m[1];
      if (target === '/') continue;
      const candidates = [path.join(DIST, target, 'index.html'), path.join(DIST, target)];
      if (!candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile())) {
        errors.push(`${path.relative(DIST, file)}: broken internal link ${target}`);
      }
    }
    // Security: no executable inline script, no inline event handlers, no external scripts, CSP present.
    const execScripts = [...html.matchAll(/<script(?![^>]*type="application\/ld\+json")[^>]*>/g)];
    if (execScripts.length) errors.push(`${path.relative(DIST, file)}: executable <script> tag found (CSP blocks it)`);
    if (/\son[a-z]+\s*=/i.test(html)) errors.push(`${path.relative(DIST, file)}: inline event handler found`);
    if (/javascript:/i.test(html)) errors.push(`${path.relative(DIST, file)}: javascript: URL found`);
    if (!/http-equiv="Content-Security-Policy"/.test(html)) errors.push(`${path.relative(DIST, file)}: missing CSP meta`);
    if (/target="_blank"(?![^>]*rel="[^"]*noopener)/.test(html)) errors.push(`${path.relative(DIST, file)}: target=_blank without noopener`);
    try {
      for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${path.relative(DIST, file)}: invalid JSON-LD (${e.message})`);
    }
  }
  for (const f of ['sitemap.xml', 'robots.txt', 'assets/site.css', '_headers', 'vercel.json']) {
    if (!fs.existsSync(path.join(DIST, f))) errors.push(`missing ${f}`);
  }
  const headers = fs.existsSync(path.join(DIST, '_headers')) ? fs.readFileSync(path.join(DIST, '_headers'), 'utf8') : '';
  for (const h of ['Content-Security-Policy', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Strict-Transport-Security']) {
    if (!headers.includes(h + ':')) errors.push(`_headers missing ${h}`);
  }
  if (/'unsafe-inline'|'unsafe-eval'|\*/.test(headers.split('\n').find((l) => l.includes('Content-Security-Policy')) || '')) {
    errors.push('CSP uses unsafe-inline, unsafe-eval or wildcard');
  }
  // Static CSS must not contain remote imports.
  const css = fs.existsSync(path.join(DIST, 'assets', 'site.css')) ? fs.readFileSync(path.join(DIST, 'assets', 'site.css'), 'utf8') : '';
  if (/@import|url\(\s*['"]?https?:/i.test(css)) errors.push('site.css loads a remote resource');
}

// 2. JSON specs parse.
for (const f of ['site/content/pages.json', 'automation/sequences.json', 'automation/n8n-flows.json', 'package.json']) {
  try {
    JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
  } catch (e) {
    errors.push(`${f}: ${e.message}`);
  }
}

// 3. Placeholders that must be filled before sending.
const seq = path.join(ROOT, 'automation', 'sequences.json');
if (fs.existsSync(seq)) {
  const count = (fs.readFileSync(seq, 'utf8').match(/\[[A-Z_ ]{3,}\]/g) || []).length;
  warnings.push(`automation/sequences.json has ${count} unfilled [PLACEHOLDER] tokens; do not send until filled`);
}

for (const w of warnings) console.log('WARN  ' + w);
for (const e of errors) console.log('ERROR ' + e);
console.log(errors.length ? `\n${errors.length} error(s).` : '\nAll checks passed.');
process.exit(errors.length ? 1 : 0);
