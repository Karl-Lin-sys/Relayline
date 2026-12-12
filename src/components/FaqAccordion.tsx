import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'migration',
    question: 'How long does it take to migrate from GitHub Actions or CircleCI?',
    answer:
      'Most teams connect their repository and run their first cached pull request pipeline in under five minutes. You can import existing workflow scripts directly or adopt a compact workflow.yaml file alongside your current CI while benchmarking build speeds.',
  },
  {
    id: 'cache-security',
    question: 'How is the content-addressed build cache isolated between organizations?',
    answer:
      'Every cache namespace is cryptographically scoped to your organization tenant and encrypted at rest using per-tenant keys. Cache mounts inside pull requests from external forks are strictly read-only to prevent cache poisoning.',
  },
  {
    id: 'database-previews',
    question: 'Do ephemeral preview branches duplicate our full production database?',
    answer:
      'No. Relayline branches an anonymized staging snapshot using copy-on-write storage blocks, so a 40 GB staging database provisions a dedicated preview branch in ~3 seconds while consuming only the diff blocks written during that PR.',
  },
  {
    id: 'committer-billing',
    question: 'Who counts as an active committer on Team and Enterprise plans?',
    answer:
      'Only engineers who push commits or manually trigger deployments during a billing month count as active committers. Product managers, designers, and QA reviewers inspecting preview URLs are always free.',
  },
  {
    id: 'self-hosted',
    question: 'Can we run builds inside our own AWS or GCP VPC?',
    answer:
      'Yes. Enterprise workspaces support VPC-peered dedicated runners and self-hosted Firecracker agents so source code, artifacts, and database seeds never leave your private network boundary.',
  },
  {
    id: 'proration',
    question: 'Can we switch between monthly and annual billing later?',
    answer:
      'You can upgrade, downgrade, or switch between monthly and annual billing at any time from workspace billing settings. Unused monthly credit is automatically prorated toward your annual invoice.',
  },
];

export function FaqAccordion() {
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = openIds.length === FAQ_ITEMS.length;

  const toggleAll = () => {
    setOpenIds(allExpanded ? [] : FAQ_ITEMS.map((item) => item.id));
  };

  return (
    <section id="faq" className="border-b border-slate-200 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-blue-700">Frequently Asked Questions</p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Architecture, security, and billing details
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer sm:self-auto"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-slate-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm leading-relaxed text-slate-600"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
