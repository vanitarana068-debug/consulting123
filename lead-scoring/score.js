// Lead scoring from the growth system plan (auredux-growth-system.md, section 4).
// Points table is taken verbatim from the plan. Thresholds: 8+ hot (call within 24h),
// 4-7 nurture, under 4 low-priority newsletter.
'use strict';

const TOP_INDUSTRIES = ['dental', 'restaurants', 'real estate', 'salons'];

const RULES = [
  { id: 'industry_top4', points: 3, test: (l) => TOP_INDUSTRIES.includes(String(l.industry || '').toLowerCase()) },
  { id: 'booking_or_whatsapp', points: 2, test: (l) => l.hasOnlineBooking === true || l.usesWhatsapp === true },
  { id: 'size_5_to_50', points: 2, test: (l) => Number.isFinite(l.staffCount) && l.staffCount >= 5 && l.staffCount <= 50 },
  { id: 'visited_pricing_or_audit', points: 3, test: (l) => l.visitedPricingOrCalculatorOrAudit === true },
  { id: 'opened_2_plus_emails', points: 2, test: (l) => Number.isFinite(l.emailsOpened) && l.emailsOpened >= 2 },
  { id: 'replied_or_booked', points: 5, test: (l) => l.repliedOrBookedAudit === true }
];

const FREE_EMAIL_DOMAINS = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'live.com', 'icloud.com', 'aol.com'];
const ROLE_PREFIXES = ['info', 'admin', 'sales', 'contact', 'hello', 'support', 'office', 'enquiries', 'enquiry'];

function scoreLead(lead) {
  const matched = RULES.filter((r) => r.test(lead));
  const score = matched.reduce((sum, r) => sum + r.points, 0);
  let tier;
  if (score >= 8) tier = 'hot';
  else if (score >= 4) tier = 'nurture';
  else tier = 'low';
  return { score, tier, matched: matched.map((r) => r.id) };
}

// Returns null if the address is usable for B2B outreach, otherwise a reason string.
function checkEmail(email) {
  const e = String(email || '').trim().toLowerCase();
  const at = e.lastIndexOf('@');
  if (at < 1 || at === e.length - 1) return 'invalid format';
  const local = e.slice(0, at);
  const domain = e.slice(at + 1);
  if (FREE_EMAIL_DOMAINS.includes(domain)) return 'free consumer domain';
  if (ROLE_PREFIXES.includes(local)) return 'role-based address';
  if (!domain.includes('.')) return 'invalid domain';
  return null;
}

module.exports = { scoreLead, checkEmail, RULES, TOP_INDUSTRIES };
