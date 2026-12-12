export interface TrialFormInput {
  email: string;
  teamSize: string;
  gitProvider: string;
}

export interface TrialFormErrors {
  email?: string;
  teamSize?: string;
  gitProvider?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateTrialForm(input: TrialFormInput): {
  valid: boolean;
  errors: TrialFormErrors;
} {
  const errors: TrialFormErrors = {};
  const trimmedEmail = input.email.trim();

  if (!trimmedEmail) {
    errors.email = 'Enter a work email address to provision your workspace.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address (for example, alex@company.com).';
  }

  if (!input.teamSize.trim()) {
    errors.teamSize = 'Select your engineering team size.';
  }

  if (!input.gitProvider.trim()) {
    errors.gitProvider = 'Select your primary Git host.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
