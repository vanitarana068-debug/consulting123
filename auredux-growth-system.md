# Auredux Digital Growth System

Scope: SEO (run with Claude in Chrome), verified business-email lead generation (run with Manus), and automated follow-up and email campaigns that turn leads into customers.

Source audit: homepage HTML of https://www.auredux.com/ (fetched 2026-12-06). Items marked **to verify** were not confirmed in a live browser session and should be checked with Claude in Chrome before acting.

---

## 1. Site audit: what the homepage shows today

### Strengths
- **Clear positioning.** "Intelligence beyond operations" and "We engineer intelligent systems that automate operations, accelerate growth and transform the way businesses work" are specific and memorable.
- **Strong offer.** The free AI audit is the single call to action, repeated in the hero, the final section and the nav. This is the right lead magnet.
- **Good content coverage.** Problems, solutions, a 5-step process, an industry list (10+ verticals), an ROI calculator and an FAQ cover most buyer objections.
- **Crawlable content.** The text is present in the server-rendered HTML, so search engines can read it.
- **Crawl permissions are open.** robots.txt allows all major bots.
- **Interactive proof.** The live workflow demo and the ROI calculator are good conversion tools.
- **Industry pages are already written.** The industry copy (dental, restaurants, real estate, salons, gyms, e-commerce, retail, hospitality, coaching, travel) is ready to become SEO landing pages.

### Gaps (ordered by impact)
1. **Everything lives on one page.** Solutions, industries, workflows, calculator and FAQ are anchors (`#solutions`, `#industries`) on the homepage. Google ranks pages, not sections, so there is no separate page for "AI receptionist for dental clinics" or "WhatsApp automation for restaurants". This is the biggest SEO gap.
2. **No sitemap.** `/sitemap.xml` returns 404. Submit one once pages exist.
3. **No structured data.** No JSON-LD was found (Organization, Service, FAQPage, LocalBusiness). The FAQ alone could earn rich results.
4. **Only one set of meta tags.** Every future page needs a unique title and description. Right now there is one title and description for the whole site.
5. **No analytics found in the HTML.** No Google Analytics, GTM, Meta Pixel or similar tags were detected in the source. **To verify** in the browser (some tags load later through scripts). Without tracking you cannot measure the funnel.
6. **Little visible proof.** Stats such as "24/7", "1–2 weeks" and "10+ industries" have no case study, client logo, testimonial or review behind them. The "In partnership with NorthStar" line needs context. Trust signals matter for lead conversion and E-E-A-T.
7. **Few contact paths.** No email address, phone, WhatsApp or booking link was found in the HTML. The only conversion path is the form, which may be a single input (**to verify**).
8. **Thin article and blog content.** There is no blog, guide or resource section to rank for informational searches such as "how to automate customer follow-ups" or "AI receptionist cost".
9. **Heavy design, weak text hierarchy in places.** The Tailwind-style and animated sections help the look but can hurt Core Web Vitals. Run PageSpeed Insights on mobile (**to verify**).
10. **Generic FAQ answers.** Several FAQ questions show only the question in the HTML (answers may be collapsed). Make sure answers are in the markup, since that is what Google reads for FAQ content.

---

## 2. System architecture

```
  SEO (Claude in Chrome)  ──►  Organic visitors ──►  Free AI audit form
                                                         │
  Verified email lists (Manus) ──► Outreach + ads ───────┤
                                                         ▼
                                  CRM (HubSpot or Airtable) ◄── n8n workflows
                                                         │
                  Lead scoring → Nurture sequences (Brevo) → Sales call → Onboarding
                                                         │
                  Dashboard: traffic, leads, pipeline, revenue, churn (weekly report)
```

The site already names the stack: n8n, Airtable, HubSpot, Brevo, OpenAI, WhatsApp, Twilio, Google Calendar and Supabase. Use the same stack so the story is consistent.

---

## 3. SEO plan (run with Claude in Chrome)

### Phase 1 (weeks 1–2): technical foundation
- Install GA4 and Google Search Console. Confirm events for form starts, form submits, calculator use, and audit bookings.
- Add a sitemap.xml and submit it in Search Console.
- Add Organization, WebSite and FAQPage JSON-LD on the homepage.
- Fix any mobile speed issues flagged by PageSpeed Insights.
- Add unique title and meta description for each new page (see below).

### Phase 2 (weeks 2–6): split the site into real pages
Create one page per target intent. Start with the 6 highest-value pages:

| URL | Target keyword intent | Core message |
|---|---|---|
| /ai-receptionist | AI receptionist for business, 24/7 call answering | Never miss a call or enquiry |
| /ai-lead-generation | AI lead qualification, automated lead follow-up | Qualified leads without manual follow-up |
| /whatsapp-automation | WhatsApp business automation, WhatsApp chatbot for business | Replies and bookings on WhatsApp |
| /industries/dental-clinics | AI for dental clinics, dental appointment reminders | Missed-call text-back and recall |
| /industries/restaurants | Restaurant WhatsApp reservations automation | Reservations and review requests |
| /ai-audit | Free AI business audit, workflow automation assessment | Book the free audit (main conversion page) |

Then add the other industries (real estate, salons, gyms, e-commerce, retail, hotels, coaching, travel).

Each page should contain: one H1, a 150–300 word intro, the problem, the workflow, a real example, a pricing or "what it costs" note, FAQs, and one CTA to the audit.

### Phase 3 (months 2–4): content for informational search
Publish 2 articles a week. Start with these clusters:
- Cost: "How much does AI automation cost for a small business?"
- Comparison: "Chatbot vs AI receptionist", "Zapier vs n8n for small business"
- How-to: "How to automate lead follow-up in HubSpot", "How to set up WhatsApp booking reminders"
- Calculator-driven: "How much time does your team waste on repetitive tasks?" (link to the calculator)

### Phase 4 (ongoing): authority and local
- Collect 10+ case studies with numbers (hours saved, enquiries recovered, revenue). Replace unsourced claims with these.
- Build Google Business Profile listings if you serve local markets.
- Earn links: guest posts, partner listings for n8n, Airtable, HubSpot and Brevo communities, and industry directories.

### Claude in Chrome tasks (what to ask it to do)
1. Open auredux.com and record the rendered title, meta description, H1 and headings on every section.
2. Check the console and network for analytics and error messages.
3. Run a mobile and desktop page-speed check (PageSpeed Insights) and note the top 3 issues.
4. Search for 15–20 target queries (for example "AI receptionist for dental clinics", "WhatsApp automation small business") and record who ranks, the page type, and the title used.
5. Repeat monthly to track rankings and competitors.

---

## 4. Verified business-email lead generation (run with Manus)

### Rules I'm following (and that Manus should follow)
- Target **business** contacts, from business sources, for B2B outreach.
- Verify every address before sending. Use an email verification step (Manus or a dedicated verifier) and remove invalid, role-based (info@, admin@) and catch-all results unless you have a reason to keep them.
- Keep a source and date for every record (where it came from, when it was verified).
- Honour opt-outs and suppression lists on every send. Never re-add an unsubscribed contact.
- Do not buy or scrape personal consumer emails, and do not send to private individuals who have not opted in.
- Comply with CAN-SPAM (US), GDPR/PECR (UK/EU), CASL (Canada), and local rules. Include your business identity and a working unsubscribe link in every email.

### Manus brief (ready to paste)
> Build a list of verified B2B contacts for these industries: dental clinics, restaurants, real estate agencies, salons and gyms, e-commerce brands, hotels, coaching institutes, travel agencies. Target city/region: [ENTER]. Company size: 2–50 staff. For each company capture: company name, website, industry, city, decision-maker title (owner, practice manager, operations, marketing), business email (verified, not role-based), source URL, verification status and date. Exclude free consumer domains (gmail, yahoo, outlook). Remove duplicates and anyone on the suppression list. Output a CSV with one row per contact and a "lead score" column (1–5) based on: fit to industry, company size, has a website with contact form, has online booking or review presence. Do not include personal phone numbers or personal social profiles.

### Lead scoring (for the CRM)
| Signal | Points |
|---|---|
| Industry in top 4 (dental, restaurants, real estate, salons) | +3 |
| Has online booking or uses WhatsApp for enquiries | +2 |
| 5–50 staff | +2 |
| Visited pricing, calculator or audit page | +3 |
| Opened 2+ emails | +2 |
| Replied or booked audit | +5 (hot) |

Score 8+ = sales call within 24 hours. 4–7 = nurture sequence. Under 4 = low-priority newsletter.

---

## 5. Email campaigns and automation (n8n + Brevo + HubSpot/Airtable)

### Automation flows
1. **New lead captured** (site form, calculator, audit page, Manus import): n8n creates or updates the contact in HubSpot/Airtable, tags the source and industry, scores the lead, and sends the welcome email.
2. **Audit booked** (Google Calendar): send confirmation, reminder 24h and 1h before, and a pre-call questionnaire.
3. **Audit no-show:** wait 2 hours, send a rebooking link. Second no-show: move to nurture.
4. **Post-audit:** send the audit summary (workflow map and savings estimate from the ROI calculator) within 1 hour, then a proposal email at day 2 and a case study at day 5.
5. **Won:** onboarding sequence and a 7-day check-in.
6. **Lost / no response:** 90-day re-engagement.

### Sample 5-email nurture sequence (cold or calculator leads)
- **Day 0:** "Your automation estimate: [X] hours a month" (link to calculator result and audit booking)
- **Day 2:** Problem email: "The 3 enquiries your team is losing after hours"
- **Day 5:** Case study with real numbers (replace with your own once you have one)
- **Day 9:** FAQ-style email: "Will this work with our CRM and WhatsApp?"
- **Day 14:** Direct offer: free audit slot, with a 15-minute option

Rules: plain text style, one CTA per email, subject lines under 50 characters, send 9–11am local time, stop the sequence on reply or booking.

### WhatsApp follow-up (use only with opt-in)
Send WhatsApp messages only to contacts who have opted in to WhatsApp messages. Use approved template messages for first contact. Keep follow-ups to 2 per week.

### Dashboard to build (Airtable or Looker Studio)
- Traffic by channel, audit form conversion rate, calculator use
- Leads by source, score and industry
- Email open, click and reply rates by sequence
- Audits booked, show rate, proposals sent, win rate, average deal value
- Monthly churn and retention for live clients

---

## 6. Converting leads into customers

- **Audit call structure (30 min):** current process (5 min), top 3 time sinks (10 min), workflow map on screen (10 min), price and next step (5 min). Send the proposal the same day.
- **Offer ladder:** free audit → one pilot workflow (fixed price, 1–2 weeks, as the site states) → monthly support and extra workflows.
- **Objections to prepare for:** "We're too small", "We tried automation and it broke", "Is our data safe?", "Will my team lose their jobs?". Each needs a short written answer on the site and in the sales script.
- **Proof before scale:** first 3–5 clients should be case-study partners in return for a discount and a testimonial.

---

## 7. KPIs and targets (first 90 days)

| Metric | Baseline | Target day 90 |
|---|---|---|
| Indexed pages | 1 | 15+ |
| Organic sessions/month | to measure | 3× baseline |
| Audit requests/month | to measure | 30+ |
| Lead-to-audit rate | to measure | 15% |
| Audit-to-customer rate | to measure | 25% |
| Email open rate (verified list) | to measure | 35%+ |
| Email bounce rate | to measure | under 3% |
| Unsubscribe rate | to measure | under 0.5% |

Track weekly. Review monthly.

---

## 8. 90-day roadmap

- **Days 1–14:** install analytics and Search Console, add sitemap and JSON-LD, build the 6 priority pages, set up CRM and n8n lead flow, write the 5-email nurture, verify and load the first 500 Manus contacts.
- **Days 15–45:** launch the nurture sequence and audit booking flow, publish 8–10 articles, collect the first 3 case studies, start outreach to verified lists in 2 industries.
- **Days 46–90:** expand to all industry pages, add WhatsApp follow-ups (opt-in), build the dashboard, review conversion at each step and fix the weakest step first.

---

## 9. What I need from you to start

1. **Analytics access** (or confirm there is none yet), and access to Search Console.
2. **Your CRM choice:** HubSpot or Airtable (the site mentions both).
3. **Your target city or region** and 2–3 industries to start with.
4. **Real case studies or numbers** you can publish. Without them, the site's claims will not convert.
5. **Your booking tool:** Google Calendar is named on the site, so confirm this is what you use.
6. **Your sending domain and email tool** (Brevo is named on the site), and your business postal address for the email footer.

## 10. Limits of this analysis
- I read the homepage HTML only. I did not run a live browser check, so scripts that load after the page renders (analytics, form behaviour) are unverified.
- I did not run Manus or access any Manus connector. The Manus brief above is ready to paste into it.
- Claude in Chrome tools are available in this session. I did not run the SEO checks above live. The task list in section 3 is ready to hand over.
- Rankings, search volumes and competitor data were not checked.
