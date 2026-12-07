# Auredux: Stage 1 and Stage 2 findings

Date: 2026-12-06. Read-only work only. No records were created, changed or sent.

## Stage 1: Business profile and ICP (for your approval)

### What Auredux sells
- AI workflow automation and AI agents for small and mid-size businesses: AI receptionist, lead qualification and follow-up, WhatsApp/customer automation, marketing automation, analytics, and general workflow integration.
- Delivery model: free AI audit, then a fixed-price pilot workflow (1–2 weeks), then ongoing support and extra workflows.
- Positioning: "Intelligence beyond operations." Partner line: "In partnership with NorthStar."
- Named stack: n8n, Airtable, WhatsApp, Twilio, Google Calendar, HubSpot, OpenAI, Brevo, Supabase.

### Gaps to resolve before outreach
- No case studies, client logos or testimonials were visible on the site. Claims such as "1–2 weeks" and "10+ industries" are unsupported. Outreach should not cite results until you have them.
- Pricing is not public. The Airtable Projects table says pricing is "open" in the knowledge base, so I have not invented any figures.

### Recommended ICPs (ranked)

| Rank | Segment | Why it fits | Likely buyer titles | Auredux service | Watch-outs |
|---|---|---|---|---|---|
| 1 | Dental clinics | Missed calls and recall are high-value; the existing base already tracks "Has AI Receptionist" and "Has Online Booking" | Practice owner, practice manager | AI receptionist, recall and reminders | Health-data rules; keep messages free of patient data |
| 2 | Real estate agencies | Fast lead response drives revenue | Founder, branch manager, head of sales | Lead qualification, viewing booking | Crowded market; many have CRMs already |
| 3 | Restaurants | WhatsApp reservations and review requests | Owner, general manager | WhatsApp automation | Low deal value; may need a packaged offer |
| 4 | Salons, gyms, coaching | Booking, no-show and renewal workflows | Owner, operations manager | Booking and reminders | Often small teams with low budgets |
| 5 | E-commerce | Order-status support and cart recovery | Head of operations, CEO | Support automation, analytics | Larger tech stack; needs integration work |

Company profile for all: 2–50 staff, English-speaking market first (UK, US, Canada, Australia, India), revenue roughly in the low millions where it can be verified. Treat revenue as a guess until verified.

Decision-maker titles to target: Founder, CEO, COO, Managing Director, Head of Operations, Head of Marketing, Business Development Director. For small firms, the owner is usually the decision-maker.

### Lead-generation strategy (proposal)
1. Research companies from permitted sources (own websites, public directories, review sites, the Google Maps listing). Do not scrape LinkedIn or bypass access controls.
2. Score each company with the 0–100 model in your brief (industry 25, profile 20, decision-maker 20, problem relevance 20, intent 15).
3. Verify emails before use. Use business domains only; exclude free providers.
4. Check consent and legal basis per contact (UK PECR/GDPR, CAN-SPAM, CASL, India DPDP) before any campaign. Business email does not by itself authorise marketing email.
5. Start with a small approved pilot: one segment, about 50 contacts, human-approved copy.

## Stage 2: Infrastructure discovery

### Airtable (read-only inspection)
- One workspace: "My First Workspace" (owner). 33 bases in total.
- Several bases are relevant and overlap heavily:

| Base | ID | Tables | Notes |
|---|---|---|---|
| North Star AI CRM | appk6ITziGF6xtHmh | Leads, Companies, Contacts, Outreach, Instagram DM Pipeline, Inbound Leads, Meetings, Proposals, Clients, Projects, Tasks, Follow Ups, Content, Revenue, SOP Library | Richest schema. Has "Lead Enrichment (AI)" field. No skills. |
| North Star AI Outreach CRM | appPHV2vR8qrD65eD | Leads, Outreach, Appointments | Dental-focused fields |
| North Star AI — Lead CRM | appbVlWrMV2NBpeju | Leads | Small. Has "Persona Type" and "Contact Method Category" |
| North Star AI, Operations OS | appYRfUrAF5yxcMoL | Companies, Contacts, Opportunities, Discovery and Audits, Projects, Tasks, Automation Library, Performance Metrics, Proposals and Agreements, Finance | Most compliance-aware: has "Permission notes", "Opted out", "Public use permitted", and "Metric source/method/limitations" fields. Closest to your Stage 3 design. |

Other bases (Instagram Outreach CRM, Sales Funnel Lead Manager - Dental AI, Website Content Hub, and several "Untitled Base" and personal project bases) are present but were not inspected in depth.

Findings:
- **Duplicate CRMs.** At least four bases track the same leads. Splitting data across them will break duplicate prevention and reporting.
- **Strongest candidate for the single source of truth:** North Star AI, Operations OS (appYRfUrAF5yxcMoL), which already has the permission and metric-evidence fields your brief requires. It lacks Brevo sync fields and a Leads/Outreach pipeline. Alternatively, North Star AI CRM (appk6ITziGF6xtHmh) has the lead pipeline fields but no compliance fields.
- **No Airtable skills** are installed on the base I checked (appk6ITziGF6xtHmh returned an empty list).
- I did not create or modify anything, per your rules.

### Brevo
- **Not available in this session.** No Brevo tool or connector is loaded. I cannot verify the API connection, sender identity, domain, lists or webhooks. Nothing will be sent through Brevo until it is connected and its sender domain is verified.

### Manus
- **Not available.** No Manus connector is loaded. Lead research and email discovery need Manus or another permitted source.

### Hermes
- **Not found** as a tool, skill or agent in this session. Central orchestration would need to run in Claude Code or n8n instead, unless you can point me to its endpoint.

### Other integrations present
- **Gmail:** search, draft and send tools are loaded. Drafts can be created; sending needs your explicit approval each time.
- **Google Calendar:** list, search, create and update events are loaded. This can support the booking flow, but the booking link itself is not configured yet.
- **Figma, Make and others:** not relevant to this project.
- **Email verification:** no verifier is connected. Options are a dedicated service (for example ZeroBounce, NeverBounce or Bouncer) or Manus if it provides verification. Not chosen yet.
- **n8n:** named on the site but not connected to this session.

## Missing items (what I need)
1. Your approval of the ICP ranking and target markets above.
2. Which Airtable base should be the master CRM. My recommendation is North Star AI, Operations OS, with the other North Star bases merged or retired after review.
3. Brevo: connect the integration, and confirm the sender domain and business postal address.
4. Manus: connect it, or confirm another permitted source for company and email discovery.
5. Booking link (Google Calendar or other).
6. Email verification provider choice.
7. Hermes: confirm where it runs, or whether n8n should take over orchestration.

## Next step (Stage 3, after approval)
Extend the chosen base with the 7 tables in your brief, using the existing tables where they already match. Do not delete any existing records. Stage 3 is not started.
