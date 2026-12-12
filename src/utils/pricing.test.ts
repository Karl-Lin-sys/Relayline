import test from 'node:test';
import assert from 'node:assert/strict';
import { PRICING_TIERS, calculateTierPrice } from './pricing';

test('calculateTierPrice keeps starter tier free in both billing cycles', () => {
  const starter = PRICING_TIERS[0];
  assert.deepEqual(calculateTierPrice(starter, 'monthly'), {
    effectiveMonthly: 0,
    annualTotalPerSeat: 0,
    annualSavingsPerSeat: 0,
  });
  assert.deepEqual(calculateTierPrice(starter, 'annual'), {
    effectiveMonthly: 0,
    annualTotalPerSeat: 0,
    annualSavingsPerSeat: 0,
  });
});

test('calculateTierPrice applies 20% annual discount for Team and Enterprise', () => {
  const team = PRICING_TIERS[1];
  const monthly = calculateTierPrice(team, 'monthly');
  assert.equal(monthly.effectiveMonthly, 29);
  assert.equal(monthly.annualSavingsPerSeat, 0);

  const annual = calculateTierPrice(team, 'annual');
  assert.equal(annual.effectiveMonthly, 23);
  assert.equal(annual.annualTotalPerSeat, 276);
  assert.equal(annual.annualSavingsPerSeat, 72);

  const enterprise = PRICING_TIERS[2];
  const entAnnual = calculateTierPrice(enterprise, 'annual');
  assert.equal(entAnnual.effectiveMonthly, 79);
  assert.equal(entAnnual.annualTotalPerSeat, 948);
  assert.equal(entAnnual.annualSavingsPerSeat, 240);
});
