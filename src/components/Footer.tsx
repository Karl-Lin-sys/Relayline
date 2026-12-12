interface FooterProps {
  onOpenTrial: () => void;
}

export function Footer({ onOpenTrial }: FooterProps) {
  return (
    <footer className="bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-200 pb-10 md:flex-row md:items-center">
          <div className="max-w-md">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Ready for sub-two-minute PR checks?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Connect a repository in 90 seconds and benchmark your build graph against your current CI.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenTrial}
              className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-800 cursor-pointer"
            >
              Start Free Trial
            </button>
            <a
              href="#preview"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100"
            >
              Try Interactive Preview
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-bold text-slate-900">Relayline</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 Relayline Inc.</span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <a href="#preview" className="hover:text-slate-900">Preview</a>
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#testimonials" className="hover:text-slate-900">Customers</a>
            <a href="#pricing" className="hover:text-slate-900">Pricing</a>
            <a href="#faq" className="hover:text-slate-900">FAQ</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
