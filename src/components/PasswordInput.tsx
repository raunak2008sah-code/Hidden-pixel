import { KeyRound } from 'lucide-react';

interface PasswordInputProps {
  label: string;
  value: string;
  required?: boolean;
  autoComplete?: string;
  onChange: (value: string) => void;
}

export function PasswordInput({ label, value, required = false, autoComplete = 'current-password', onChange }: PasswordInputProps) {
  return (
    <label className="block">
      <span className="form-label">{label}</span>
      <span className="relative block">
        <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan" aria-hidden="true" />
        <input
          type="password"
          value={value}
          required={required}
          onChange={(event) => onChange(event.target.value)}
          className="field pl-10"
          placeholder="Password"
          autoComplete={autoComplete}
        />
      </span>
    </label>
  );
}
