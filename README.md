# Auredux growth system: code and content

Planning documents: `auredux-growth-system.md`, `auredux-stage1-2-findings.md`.

## Layout

| Path | What it is |
|---|---|
| `site/content/pages.json` | Copy and metadata for the six priority SEO pages |
| `site/build.js` | Generates HTML, JSON-LD, sitemap.xml and robots.txt into `site/dist` |
| `site/assets/site.css` | Shared styles |
| `lead-scoring/score.js` | Points-based lead scoring and email checks |
| `lead-scoring/score.test.js` | Tests for scoring and email checks |
| `automation/sequences.json` | Email drafts: nurture, audit, post-audit, won, lost |
| `automation/n8n-flows.json` | Flow spec for n8n (steps, triggers, credentials needed) |
| `manus/brief.md` | Ready-to-paste Manus brief and CRM import rule |

## Commands

```powershell
node site/build.js
node --test lead-scoring/
```

## Before anything goes live

- Placeholders in `[BRACKETS]` must be replaced. Nothing sends with placeholders in it.
- Case studies are placeholders. Do not publish results that have not been approved.
- Pricing is not public; pages say "set after the free AI audit".
- Email sends need Brevo connected, a verified sender domain and the business postal address.
- Lead imports need a chosen master CRM (see the findings doc).
- Stage 3 (Airtable tables) is not built here; it waits on your approval of the master base.

## Not connected yet

Brevo, Manus, n8n, the CRM, Google Calendar booking and an email verifier. Tell me which to connect next.
