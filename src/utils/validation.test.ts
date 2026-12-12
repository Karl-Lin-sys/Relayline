import test from 'node:test';
import assert from 'node:assert/strict';
import { validateTrialForm } from './validation';

test('validateTrialForm rejects empty and malformed emails', () => {
  const emptyResult = validateTrialForm({
    email: '   ',
    teamSize: '10-49',
    gitProvider: 'GitHub',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.email);

  const badEmail = validateTrialForm({
    email: 'not-an-email',
    teamSize: '10-49',
    gitProvider: 'GitHub',
  });
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.email);
});

test('validateTrialForm accepts complete valid input', () => {
  const validResult = validateTrialForm({
    email: 'maya@linearlabs.io',
    teamSize: '10-49',
    gitProvider: 'GitHub',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});
