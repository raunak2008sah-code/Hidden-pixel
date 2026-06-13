import { LockKeyhole, Type } from 'lucide-react';
import { EncodeMode } from '../types/steganography';

interface ModeSelectorProps {
  mode: EncodeMode;
  onChange: (mode: EncodeMode) => void;
}

export function ModeSelector({ mode, onChange }: ModeSelectorProps) {
  return (
    <fieldset>
      <legend className="form-label">Mode</legend>
      <div className="grid grid-cols-2 gap-2 rounded-lg border border-white/10 bg-ink/55 p-1">
        <button
          type="button"
          className={`segmented-button ${mode === 'standard' ? 'segmented-button-active' : ''}`}
          onClick={() => onChange('standard')}
          aria-pressed={mode === 'standard'}
        >
          <Type className="h-4 w-4" aria-hidden="true" />
          Standard
        </button>
        <button
          type="button"
          className={`segmented-button ${mode === 'protected' ? 'segmented-button-active' : ''}`}
          onClick={() => onChange('protected')}
          aria-pressed={mode === 'protected'}
        >
          <LockKeyhole className="h-4 w-4" aria-hidden="true" />
          Protected
        </button>
      </div>
    </fieldset>
  );
}
