# Manus brief: verified B2B contact list

Copy the block below into Manus. Fill in the target city or region before sending. Do not run it until the sourcing and consent rules below are confirmed.

## Brief

Build a list of verified B2B contacts for these industries: dental clinics, restaurants, real estate agencies, salons and gyms, e-commerce brands, hotels, coaching institutes, travel agencies.

Target city or region: [ENTER]
Company size: 2 to 50 staff.

For each company capture:
- company name
- website
- industry
- city
- decision-maker title (owner, practice manager, operations, marketing)
- business email (verified, not role-based)
- source URL
- verification status and date

Exclude free consumer domains (gmail, yahoo, outlook, hotmail, icloud, aol).
Remove duplicates and anyone on the suppression list.
Do not include personal phone numbers or personal social profiles.

Output a CSV with one row per contact and a "lead score" column (1 to 5) based on: fit to industry, company size, has a website with contact form, has online booking or review presence.

## Rules Manus must follow

- Source from business sources only: company websites, public directories, review sites, Google Maps listings. Do not scrape LinkedIn or bypass access controls.
- Verify every address before it is listed. Mark invalid, role-based (info@, admin@) and catch-all results as excluded.
- Record source URL and verification date for every row.
- Do not buy or scrape personal consumer emails.
- Consent is checked before any campaign. Business email alone does not authorise marketing email (UK PECR/GDPR, CAN-SPAM, CASL, India DPDP).

## Import into the CRM

Run the CSV through `lead-scoring/score.js` (`checkEmail`, then `scoreLead`) before import. Rows that fail the email check go to the review queue, not the CRM.
