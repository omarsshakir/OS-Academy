import { useState } from 'react';

/** The server's password policy, in the learner's words (security.password_problems). */
export const PASSWORD_RULE =
  'At least 12 characters, with three of: lower case, upper case, digits, symbols — or simply 20+ characters.';

/** A password input with a show/hide toggle, as on the sign-in page. */
export function PasswordField({
  id, label, value, onChange, autoComplete, hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: 'new-password' | 'current-password';
  hint?: string;
}) {
  const [reveal, setReveal] = useState(false);
  return (
    <div className="os-field">
      <label className="os-label" htmlFor={id}>{label}</label>
      <div className="os-password">
        <input
          id={id}
          className="os-input"
          type={reveal ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={value}
          maxLength={200}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          required
        />
        <button
          type="button"
          className="os-password__reveal"
          aria-label={reveal ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={reveal}
          onClick={() => setReveal((shown) => !shown)}
        >
          {reveal ? 'Hide' : 'Show'}
        </button>
      </div>
      {hint && <p id={`${id}-hint`} className="os-hint">{hint}</p>}
    </div>
  );
}
