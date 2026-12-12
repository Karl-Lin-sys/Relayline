import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { BillingCycle, PricingTier, calculateTierPrice } from '../utils/pricing';
import { TrialFormErrors, validateTrialForm } from '../utils/validation';

interface TrialModalProps {
  isOpen: boolean;
  selectedTier: PricingTier;
  billingCycle: BillingCycle;
  onClose: () => void;
}

export function TrialModal({
  isOpen,
  selectedTier,
  billingCycle,
  onClose,
}: TrialModalProps) {
  const [email, setEmail] = useState('');
  const [teamSize, setTeamSize] = useState('10-49');
  const [gitProvider, setGitProvider] = useState('GitHub');
  const [errors, setErrors] = useState<TrialFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrors({});
    }
  }, [isOpen, selectedTier.id, billingCycle]);

  if (!isOpen) {
    return null;
  }

  const priceInfo = calculateTierPrice(selectedTier, billingCycle);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateTrialForm({ email, teamSize, gitProvider });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="trial-modal-title"
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 id="trial-modal-title" className="font-display text-lg font-bold text-slate-900">
              Provision your {selectedTier.name} workspace
            </h2>
            <p className="mt-1 text-xs text-slate-600 tabular-nums">
              {selectedTier.monthlyPrice === 0
                ? 'Starter plan · $0 forever free'
                : `${selectedTier.name} (${billingCycle}) · $${priceInfo.effectiveMonthly}/committer/mo`}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close workspace setup dialog"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
              Workspace invite sent
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              We sent a setup link to <span className="font-medium text-slate-900">{email.trim()}</span> for your {selectedTier.name} workspace ({gitProvider}, {teamSize} engineers).
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="trial-email" className="block text-xs font-semibold text-slate-700">
                Work email
              </label>
              <input
                id="trial-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="alex@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'trial-email-error' : undefined}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              />
              {errors.email && (
                <p id="trial-email-error" role="alert" className="mt-1.5 text-xs text-rose-700">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="trial-team-size" className="block text-xs font-semibold text-slate-700">
                  Team size
                </label>
                <select
                  id="trial-team-size"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                >
                  <option value="1-9">1–9 engineers</option>
                  <option value="10-49">10–49 engineers</option>
                  <option value="50-199">50–199 engineers</option>
                  <option value="200+">200+ engineers</option>
                </select>
              </div>

              <div>
                <label htmlFor="trial-git-provider" className="block text-xs font-semibold text-slate-700">
                  Git provider
                </label>
                <select
                  id="trial-git-provider"
                  value={gitProvider}
                  onChange={(e) => setGitProvider(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                >
                  <option value="GitHub">GitHub</option>
                  <option value="GitLab">GitLab</option>
                  <option value="Bitbucket">Bitbucket</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer"
            >
              Create Workspace
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
