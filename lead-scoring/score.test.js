'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { scoreLead, checkEmail } = require('./score');

test('hot lead reaches 8+ points', () => {
  const r = scoreLead({
    industry: 'Dental', hasOnlineBooking: true, staffCount: 12,
    visitedPricingOrCalculatorOrAudit: true, emailsOpened: 3
  });
  assert.equal(r.score, 3 + 2 + 2 + 3 + 2);
  assert.equal(r.tier, 'hot');
});

test('reply alone makes a lead hot only with other signals', () => {
  assert.equal(scoreLead({ repliedOrBookedAudit: true }).tier, 'nurture');
  assert.equal(scoreLead({ repliedOrBookedAudit: true, industry: 'restaurants', usesWhatsapp: true }).tier, 'hot');
});

test('threshold boundaries: 4 is nurture, 3 is low', () => {
  assert.equal(scoreLead({ industry: 'gyms', visitedPricingOrCalculatorOrAudit: true }).score, 3);
  assert.equal(scoreLead({ industry: 'gyms', visitedPricingOrCalculatorOrAudit: true }).tier, 'low');
  assert.equal(scoreLead({ industry: 'dental', staffCount: 10 }).score, 5);
  assert.equal(scoreLead({ industry: 'dental', staffCount: 10 }).tier, 'nurture');
});

test('staff size bounds are inclusive at 5 and 50, exclusive outside', () => {
  assert.deepEqual(scoreLead({ staffCount: 5 }).matched, ['size_5_to_50']);
  assert.deepEqual(scoreLead({ staffCount: 50 }).matched, ['size_5_to_50']);
  assert.deepEqual(scoreLead({ staffCount: 4 }).matched, []);
  assert.deepEqual(scoreLead({ staffCount: 51 }).matched, []);
});

test('empty lead scores zero and is low', () => {
  assert.deepEqual(scoreLead({}), { score: 0, tier: 'low', matched: [] });
});

test('email checks reject free, role-based and malformed addresses', () => {
  assert.equal(checkEmail('owner@gmail.com'), 'free consumer domain');
  assert.equal(checkEmail('info@clinic.co.uk'), 'role-based address');
  assert.equal(checkEmail('not-an-email'), 'invalid format');
  assert.equal(checkEmail('owner@localhost'), 'invalid domain');
  assert.equal(checkEmail('  Jane@Clinic.co.uk '), null);
});
