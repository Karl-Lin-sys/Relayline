export type StepStatus = 'queued' | 'running' | 'passed' | 'reused';

export interface PipelineStep {
  id: string;
  name: string;
  durationSec: number;
  status: StepStatus;
  cacheHit: boolean;
  summary: string;
  logs: string[];
}

export interface PullRequestScenario {
  id: string;
  prNumber: string;
  title: string;
  branch: string;
  commitSha: string;
  author: string;
  previewUrl: string;
  changedFiles: number;
  additions: number;
  deletions: number;
  diffSnippet: {
    file: string;
    lines: { type: 'context' | 'add' | 'remove'; lineNum: number; code: string }[];
  };
  configYaml: string;
  steps: PipelineStep[];
}

export const PR_SCENARIOS: PullRequestScenario[] = [
  {
    id: 'pr-418',
    prNumber: '#418',
    title: 'Session token rotation',
    branch: 'feat/auth-token-rotation',
    commitSha: '9f4a21c',
    author: 'Maya Lin',
    previewUrl: 'https://pr-418.preview.relayline.dev',
    changedFiles: 4,
    additions: 68,
    deletions: 19,
    diffSnippet: {
      file: 'src/auth/rotateSession.ts',
      lines: [
        { type: 'context', lineNum: 14, code: 'export async function rotateSession(tokenId: string) {' },
        { type: 'remove', lineNum: 15, code: '  return sessionStore.refreshLegacy(tokenId);' },
        { type: 'add', lineNum: 15, code: '  const nextKey = await keyVault.issueEd25519(tokenId);' },
        { type: 'add', lineNum: 16, code: '  await sessionStore.commitAtomic(tokenId, nextKey, { ttlSec: 900 });' },
        { type: 'add', lineNum: 17, code: '  return nextKey;' },
        { type: 'context', lineNum: 18, code: '}' },
      ],
    },
    configYaml: `version: 2
workflow: pull-request
cache:
  key: pnpm-\${{ hashFiles('pnpm-lock.yaml') }}
  paths: [node_modules/.pnpm, .turbo]
jobs:
  verify:
    runs-on: relay-linux-8c
    steps:
      - checkout
      - restore-cache
      - run: pnpm typecheck && pnpm test:unit
      - preview:
          ttl: 72h
          seed: staging-anonymized`,
    steps: [
      {
        id: 'checkout',
        name: 'Shallow git checkout',
        durationSec: 1.8,
        status: 'passed',
        cacheHit: false,
        summary: 'Cloned branch feat/auth-token-rotation at 9f4a21c',
        logs: [
          'Fetching ref refs/pull/418/head (depth=1)',
          'Checked out commit 9f4a21c in 1.8s',
        ],
      },
      {
        id: 'cache',
        name: 'Restore workspace cache',
        durationSec: 2.4,
        status: 'reused',
        cacheHit: true,
        summary: 'Mounted content-addressed layer (1.42 GB)',
        logs: [
          'Resolved digest sha256:8c91e...a40b from regional NVMe store',
          'Mounted 412 packages into node_modules in 2.4s',
        ],
      },
      {
        id: 'checks',
        name: 'Typecheck & unit suite',
        durationSec: 14.2,
        status: 'passed',
        cacheHit: false,
        summary: '148 tests passed across 4 affected workspaces',
        logs: [
          'Affected graph detected: @acme/auth, @acme/web',
          'tsc --noEmit: 0 errors (4.1s)',
          'test:unit: 148 passed, 0 failed (10.1s)',
        ],
      },
      {
        id: 'preview',
        name: 'Provision preview branch',
        durationSec: 6.1,
        status: 'passed',
        cacheHit: false,
        summary: 'Live HTTPS route ready with seeded test DB',
        logs: [
          'Cloned anonymized Postgres snapshot in 2.9s',
          'Published container digest to edge router (us-east, eu-central)',
          'Ready: https://pr-418.preview.relayline.dev',
        ],
      },
    ],
  },
  {
    id: 'pr-419',
    prNumber: '#419',
    title: 'Edge cache invalidation',
    branch: 'fix/edge-surrogate-purge',
    commitSha: '3b8d0e7',
    author: 'David Okafor',
    previewUrl: 'https://pr-419.preview.relayline.dev',
    changedFiles: 2,
    additions: 31,
    deletions: 8,
    diffSnippet: {
      file: 'src/edge/purgeSurrogate.ts',
      lines: [
        { type: 'context', lineNum: 22, code: 'export function buildPurgeBatch(keys: string[]) {' },
        { type: 'remove', lineNum: 23, code: '  return keys.map((k) => k.trim());' },
        { type: 'add', lineNum: 23, code: '  const unique = Array.from(new Set(keys.map((k) => k.trim())));' },
        { type: 'add', lineNum: 24, code: '  return chunkArray(unique, 100);' },
        { type: 'context', lineNum: 25, code: '}' },
      ],
    },
    configYaml: `version: 2
workflow: pull-request
cache:
  key: pnpm-\${{ hashFiles('pnpm-lock.yaml') }}
  paths: [node_modules/.pnpm, .turbo]
jobs:
  verify:
    runs-on: relay-linux-8c
    steps:
      - checkout
      - restore-cache
      - run: pnpm --filter @acme/edge test
      - preview:
          ttl: 48h`,
    steps: [
      {
        id: 'checkout',
        name: 'Shallow git checkout',
        durationSec: 1.4,
        status: 'passed',
        cacheHit: false,
        summary: 'Cloned branch fix/edge-surrogate-purge at 3b8d0e7',
        logs: [
          'Fetching ref refs/pull/419/head (depth=1)',
          'Checked out commit 3b8d0e7 in 1.4s',
        ],
      },
      {
        id: 'cache',
        name: 'Restore workspace cache',
        durationSec: 1.9,
        status: 'reused',
        cacheHit: true,
        summary: 'Mounted content-addressed layer (1.42 GB)',
        logs: [
          'Resolved digest sha256:8c91e...a40b from regional NVMe store',
          'Skipped unchanged @acme/web build artifacts',
        ],
      },
      {
        id: 'checks',
        name: 'Typecheck & unit suite',
        durationSec: 8.6,
        status: 'passed',
        cacheHit: false,
        summary: '64 edge routing specs passed',
        logs: [
          'Affected graph detected: @acme/edge only',
          'test:edge: 64 passed, 0 failed (8.6s)',
        ],
      },
      {
        id: 'preview',
        name: 'Provision preview branch',
        durationSec: 4.5,
        status: 'passed',
        cacheHit: false,
        summary: 'Edge preview worker active across 12 PoPs',
        logs: [
          'Bundled worker artifact (184 KB gzipped)',
          'Ready: https://pr-419.preview.relayline.dev',
        ],
      },
    ],
  },
  {
    id: 'pr-420',
    prNumber: '#420',
    title: 'Idempotent webhook queue',
    branch: 'feat/webhook-idempotency',
    commitSha: '7c12f4a',
    author: 'Hannah Lindqvist',
    previewUrl: 'https://pr-420.preview.relayline.dev',
    changedFiles: 6,
    additions: 112,
    deletions: 24,
    diffSnippet: {
      file: 'src/billing/enqueueWebhook.ts',
      lines: [
        { type: 'context', lineNum: 9, code: 'export async function enqueueWebhook(event: StripeEvent) {' },
        { type: 'remove', lineNum: 10, code: '  await queue.push(event);' },
        { type: 'add', lineNum: 10, code: '  await queue.pushIfAbsent(event.id, event, { windowHours: 24 });' },
        { type: 'context', lineNum: 11, code: '}' },
      ],
    },
    configYaml: `version: 2
workflow: pull-request
cache:
  key: pnpm-\${{ hashFiles('pnpm-lock.yaml') }}
  paths: [node_modules/.pnpm, .turbo]
jobs:
  verify:
    runs-on: relay-linux-16c
    steps:
      - checkout
      - restore-cache
      - run: pnpm test:integration
      - preview:
          ttl: 72h
          seed: billing-sandbox`,
    steps: [
      {
        id: 'checkout',
        name: 'Shallow git checkout',
        durationSec: 2.1,
        status: 'passed',
        cacheHit: false,
        summary: 'Cloned branch feat/webhook-idempotency at 7c12f4a',
        logs: [
          'Fetching ref refs/pull/420/head (depth=1)',
          'Checked out commit 7c12f4a in 2.1s',
        ],
      },
      {
        id: 'cache',
        name: 'Restore workspace cache',
        durationSec: 2.6,
        status: 'reused',
        cacheHit: true,
        summary: 'Mounted content-addressed layer (1.42 GB)',
        logs: [
          'Resolved digest sha256:8c91e...a40b from regional NVMe store',
          'Restored billing-sandbox container image layer',
        ],
      },
      {
        id: 'checks',
        name: 'Integration & replay suite',
        durationSec: 18.4,
        status: 'passed',
        cacheHit: false,
        summary: '92 webhook replay assertions passed',
        logs: [
          'Started ephemeral Redis + Postgres sidecars in 1.2s',
          'test:integration: 92 passed, 0 failed (17.2s)',
        ],
      },
      {
        id: 'preview',
        name: 'Provision preview branch',
        durationSec: 5.8,
        status: 'passed',
        cacheHit: false,
        summary: 'Sandbox preview endpoint live with replay inspector',
        logs: [
          'Attached billing-sandbox fixture seed',
          'Ready: https://pr-420.preview.relayline.dev',
        ],
      },
    ],
  },
];

export function computeTotalDurationSec(steps: PipelineStep[]): number {
  const total = steps.reduce((acc, step) => {
    if (step.status === 'queued') {
      return acc;
    }
    return acc + step.durationSec;
  }, 0);
  return Math.round(total * 10) / 10;
}

export function advancePipelineRun(steps: PipelineStep[], activeIndex: number): PipelineStep[] {
  return steps.map((step, index) => {
    if (index < activeIndex) {
      return {
        ...step,
        status: step.cacheHit ? 'reused' : 'passed',
      };
    }
    if (index === activeIndex) {
      return {
        ...step,
        status: 'running',
      };
    }
    return {
      ...step,
      status: 'queued',
    };
  });
}

export function completePipelineRun(steps: PipelineStep[]): PipelineStep[] {
  return steps.map((step) => ({
    ...step,
    status: step.cacheHit ? 'reused' : 'passed',
  }));
}

export function estimateCacheSavings(dailyBuilds: number, coldDurationMin: number): {
  cachedDurationMin: number;
  minutesSavedPerDay: number;
  hoursSavedPerMonth: number;
} {
  const safeBuilds = Math.max(1, Math.min(5000, dailyBuilds));
  const safeCold = Math.max(1, Math.min(120, coldDurationMin));
  const cachedDurationMin = Math.max(0.8, Math.round(safeCold * 0.22 * 10) / 10);
  const minutesSavedPerDay = Math.round((safeCold - cachedDurationMin) * safeBuilds);
  const hoursSavedPerMonth = Math.round((minutesSavedPerDay * 22) / 60);
  return {
    cachedDurationMin,
    minutesSavedPerDay,
    hoursSavedPerMonth,
  };
}
