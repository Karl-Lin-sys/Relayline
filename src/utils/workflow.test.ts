import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PR_SCENARIOS,
  advancePipelineRun,
  completePipelineRun,
  computeTotalDurationSec,
  estimateCacheSavings,
} from './workflow';

test('computeTotalDurationSec sums non-queued steps accurately', () => {
  const scenario = PR_SCENARIOS[0];
  const running = advancePipelineRun(scenario.steps, 1);
  // Step 0 is passed (1.8), step 1 is running (2.4), steps 2 & 3 are queued
  assert.equal(computeTotalDurationSec(running), 4.2);

  const completed = completePipelineRun(scenario.steps);
  assert.equal(computeTotalDurationSec(completed), 24.5);
});

test('advancePipelineRun preserves cache reuse status on completed cache step', () => {
  const scenario = PR_SCENARIOS[0];
  const stepTwoRunning = advancePipelineRun(scenario.steps, 2);
  assert.equal(stepTwoRunning[0].status, 'passed');
  assert.equal(stepTwoRunning[1].status, 'reused');
  assert.equal(stepTwoRunning[2].status, 'running');
  assert.equal(stepTwoRunning[3].status, 'queued');
});

test('estimateCacheSavings returns bounded positive time savings', () => {
  const result = estimateCacheSavings(40, 12);
  assert.equal(result.cachedDurationMin, 2.6);
  assert.equal(result.minutesSavedPerDay, 376);
  assert.equal(result.hoursSavedPerMonth, 138);
});
