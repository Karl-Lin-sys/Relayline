import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Database,
  ExternalLink,
  GitBranch,
  Play,
  RotateCw,
} from 'lucide-react';
import {
  PR_SCENARIOS,
  PipelineStep,
  advancePipelineRun,
  completePipelineRun,
  computeTotalDurationSec,
} from '../utils/workflow';

interface HeroPreviewProps {
  onOpenTrial: () => void;
}

type PreviewTab = 'pipeline' | 'diff' | 'config';

function StepStatusBadge({ status }: { status: PipelineStep['status'] }) {
  if (status === 'running') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 whitespace-nowrap shrink-0">
        <RotateCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        Running
      </span>
    );
  }
  if (status === 'reused') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
        <Database className="h-3.5 w-3.5" aria-hidden="true" />
        Cached
      </span>
    );
  }
  if (status === 'passed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0">
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
        Passed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
      Queued
    </span>
  );
}

export function HeroPreview({ onOpenTrial }: HeroPreviewProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(PR_SCENARIOS[0].id);
  const [activeTab, setActiveTab] = useState<PreviewTab>('pipeline');
  const [selectedStepId, setSelectedStepId] = useState<string>(PR_SCENARIOS[0].steps[0].id);
  const [steps, setSteps] = useState<PipelineStep[]>(() => completePipelineRun(PR_SCENARIOS[0].steps));
  const [isRunning, setIsRunning] = useState(false);
  const [runCount, setRunCount] = useState(1);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const timerRefs = useRef<number[]>([]);

  const scenario = PR_SCENARIOS.find((item) => item.id === selectedScenarioId) ?? PR_SCENARIOS[0];
  const selectedStep = steps.find((step) => step.id === selectedStepId) ?? steps[0];
  const totalDurationSec = computeTotalDurationSec(steps);

  const clearTimers = () => {
    timerRefs.current.forEach((id) => window.clearTimeout(id));
    timerRefs.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSelectScenario = (scenarioId: string) => {
    clearTimers();
    const nextScenario = PR_SCENARIOS.find((item) => item.id === scenarioId) ?? PR_SCENARIOS[0];
    setSelectedScenarioId(scenarioId);
    setSteps(completePipelineRun(nextScenario.steps));
    setSelectedStepId(nextScenario.steps[0].id);
    setIsRunning(false);
    setCopiedUrl(false);
  };

  const handleRunPipeline = () => {
    if (isRunning) {
      return;
    }
    clearTimers();
    setActiveTab('pipeline');
    setIsRunning(true);
    setRunCount((c) => c + 1);

    const baseSteps = scenario.steps;
    setSteps(advancePipelineRun(baseSteps, 0));
    setSelectedStepId(baseSteps[0].id);

    baseSteps.forEach((step, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        setSteps(advancePipelineRun(baseSteps, idx));
        setSelectedStepId(step.id);
      }, idx * 450);
      timerRefs.current.push(t);
    });

    const finishTimer = window.setTimeout(() => {
      setSteps(completePipelineRun(baseSteps));
      setIsRunning(false);
    }, baseSteps.length * 450);
    timerRefs.current.push(finishTimer);
  };

  const handleCopyPreviewUrl = async () => {
    try {
      await navigator.clipboard.writeText(scenario.previewUrl);
    } catch {
      // Clipboard API may be restricted in headless contexts; visual confirmation still updates.
    }
    setCopiedUrl(true);
    const t = window.setTimeout(() => setCopiedUrl(false), 1800);
    timerRefs.current.push(t);
  };

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-blue-700">
            Deterministic CI/CD &amp; Ephemeral Preview Environments
          </p>
          <h1
            className="mt-4 font-display font-bold tracking-tight text-slate-900"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.6rem)', lineHeight: 1.08, textWrap: 'balance' }}
          >
            Ship pull requests with live preview branches in seconds
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
            Relayline replaces brittle build scripts with content-addressed NVMe caching, isolated preview databases, and atomic production rollbacks.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenTrial}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 cursor-pointer"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Compare Pricing
            </a>
          </div>
          <p
            className="mx-auto mt-4 max-w-xl text-xs text-slate-500"
            style={{ textWrap: 'balance' }}
          >
            14-day team trial · No credit card required · GitHub &amp; GitLab OAuth in 90s
          </p>
        </div>

        {/* Interactive Hero Preview Workbench */}
        <div
          id="preview"
          aria-label="Interactive workflow preview"
          className="mt-12 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          {/* Top Scenario Switcher & Primary Preview Control */}
          <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3.5 sm:px-5 sm:py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0" role="tablist" aria-label="Pull request scenarios">
              {PR_SCENARIOS.map((item) => {
                const selected = item.id === scenario.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectScenario(item.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                      selected
                        ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span className="font-mono">{item.prNumber}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="text-xs text-slate-600 font-mono tabular-nums whitespace-nowrap">
                Run #{runCount} · {totalDurationSec.toFixed(1)}s
              </div>
              <button
                type="button"
                onClick={handleRunPipeline}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-slate-800 disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                {isRunning ? (
                  <>
                    <RotateCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Running Checks...
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Run Pipeline
                  </>
                )}
              </button>
            </div>
          </div>

          {/* PR Metadata Strip & View Tabs */}
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-mono text-slate-800">
                <GitBranch className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                {scenario.branch}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{scenario.commitSha}</span>
              <span aria-hidden="true">·</span>
              <span>{scenario.author}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {scenario.changedFiles} files (<span className="text-emerald-700 font-mono">+{scenario.additions}</span>{' '}
                <span className="text-rose-700 font-mono">-{scenario.deletions}</span>)
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start md:self-auto" role="tablist" aria-label="Preview inspector views">
              {(
                [
                  { id: 'pipeline', label: 'Pipeline Run' },
                  { id: 'diff', label: 'Preview Diff' },
                  { id: 'config', label: 'relayline.yaml' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Body */}
          {activeTab === 'pipeline' && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Step List */}
              <div className="divide-y divide-slate-200 border-b border-slate-200 lg:col-span-5 lg:border-b-0 lg:border-r">
                {steps.map((step, index) => {
                  const isSelected = step.id === selectedStep.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setSelectedStepId(step.id)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-700 ${
                        isSelected ? 'bg-blue-50/70' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-slate-400 tabular-nums">
                            0{index + 1}
                          </span>
                          <span className="truncate text-sm font-semibold text-slate-900">
                            {step.name}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs text-slate-600">
                          {step.summary}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <StepStatusBadge status={step.status} />
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {step.status === 'queued' ? '--' : `${step.durationSec.toFixed(1)}s`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Step Log Terminal + Live Preview URL */}
              <div className="flex flex-col justify-between bg-slate-950 p-5 text-slate-100 lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3">
                    <div className="text-xs font-mono text-slate-300">
                      Step Output: <span className="font-semibold text-white">{selectedStep.name}</span>
                    </div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {selectedStep.status === 'queued'
                        ? 'waiting'
                        : `${selectedStep.durationSec.toFixed(1)}s`}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 font-mono text-xs leading-relaxed">
                    {selectedStep.status === 'queued' ? (
                      <p className="text-slate-400">
                        Waiting for upstream step completion before starting runner...
                      </p>
                    ) : (
                      selectedStep.logs.map((line, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span className="select-none text-slate-500 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-slate-200">{line}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-slate-800 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">
                      {isRunning ? 'Provisioning ephemeral preview endpoint...' : 'Ephemeral Preview URL Ready'}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs text-blue-300">
                      {scenario.previewUrl}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyPreviewUrl}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-800 cursor-pointer"
                    >
                      {copiedUrl ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          Copied URL
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy URL
                        </>
                      )}
                    </button>
                    <a
                      href="#pricing"
                      className="inline-flex items-center gap-1 rounded-md bg-blue-700 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-600"
                    >
                      Deploy Yours
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'diff' && (
            <div className="bg-slate-950 p-5 text-slate-100">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono text-xs text-slate-300">{scenario.diffSnippet.file}</span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  +{scenario.additions} / -{scenario.deletions}
                </span>
              </div>
              <div className="mt-3 overflow-x-auto font-mono text-xs leading-6">
                {scenario.diffSnippet.lines.map((line, i) => {
                  const rowBg =
                    line.type === 'add'
                      ? 'bg-emerald-950/60 text-emerald-200'
                      : line.type === 'remove'
                      ? 'bg-rose-950/60 text-rose-200'
                      : 'text-slate-300';
                  const prefix = line.type === 'add' ? '+' : line.type === 'remove' ? '-' : ' ';
                  return (
                    <div key={i} className={`flex gap-4 px-2 ${rowBg}`}>
                      <span className="w-8 shrink-0 select-none text-right text-slate-500 tabular-nums">
                        {line.lineNum}
                      </span>
                      <span className="w-3 shrink-0 select-none">{prefix}</span>
                      <span className="whitespace-pre">{line.code}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'config' && (
            <div className="bg-slate-950 p-5 text-slate-100">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono text-xs text-slate-300">.relayline/workflow.yaml</span>
                <span className="text-xs text-slate-400">Zero-boilerplate schema v2</span>
              </div>
              <pre className="mt-3 overflow-x-auto font-mono text-xs leading-6 text-slate-200">
                {scenario.configYaml}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
