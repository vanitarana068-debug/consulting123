// Checks each configured API key with one read-only request.
// Prints status only. Key values are never printed or logged.
// Usage: node scripts/check-connections.js   (reads .env in the project root)
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

// Load .env without any dependency. Existing environment variables win.
function loadEnv() {
  const file = path.join(ROOT, '.env');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const SERVICES = [
  {
    name: 'Brevo',
    env: ['BREVO_API_KEY'],
    check: async (e) => fetch('https://api.brevo.com/v3/account', { headers: { 'api-key': e.BREVO_API_KEY, accept: 'application/json' } })
  },
  {
    name: 'Semrush',
    env: ['SEMRUSH_API_KEY'],
    // Semrush reports return plain text; a balance call confirms the key without spending units.
    check: async (e) => fetch(`https://api.semrush.com/?type=api_units&key=${encodeURIComponent(e.SEMRUSH_API_KEY)}`)
  },
  {
    name: 'n8n',
    env: ['N8N_BASE_URL', 'N8N_API_KEY'],
    check: async (e) => fetch(`${e.N8N_BASE_URL.replace(/\/$/, '')}/api/v1/workflows?limit=1`, { headers: { 'X-N8N-API-KEY': e.N8N_API_KEY } })
  },
  {
    name: 'HubSpot',
    env: ['HUBSPOT_ACCESS_TOKEN'],
    check: async (e) => fetch('https://api.hubapi.com/crm/v3/objects/contacts?limit=1', { headers: { Authorization: `Bearer ${e.HUBSPOT_ACCESS_TOKEN}` } })
  },
  {
    name: 'Airtable',
    env: ['AIRTABLE_TOKEN'],
    check: async (e) => fetch('https://api.airtable.com/v0/meta/whoami', { headers: { Authorization: `Bearer ${e.AIRTABLE_TOKEN}` } })
  }
];

async function main() {
  loadEnv();
  let failures = 0;
  for (const s of SERVICES) {
    const missing = s.env.filter((k) => !process.env[k]);
    if (missing.length) {
      console.log(`SKIP  ${s.name}: not set (${missing.join(', ')})`);
      continue;
    }
    try {
      const res = await s.check(process.env);
      if (res.ok) console.log(`OK    ${s.name}: HTTP ${res.status}`);
      else { console.log(`FAIL  ${s.name}: HTTP ${res.status}`); failures++; }
    } catch (err) {
      // Print only the error class, never the request details (they contain the key).
      console.log(`FAIL  ${s.name}: network error (${err.name})`);
      failures++;
    }
  }
  console.log(failures ? `\n${failures} connection(s) failed.` : '\nNo failures among configured services.');
  process.exit(failures ? 1 : 0);
}

main();
