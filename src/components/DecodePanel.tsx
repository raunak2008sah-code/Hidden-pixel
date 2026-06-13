import { Copy, ScanLine } from 'lucide-react';
import { EncodeMode } from '../types/steganography';
import { PasswordInput } from './PasswordInput';

interface DecodePanelProps {
  decodedText: string;
  decodedMode: EncodeMode | null;
  decodePassword: string;
  isProcessing: boolean;
  onDecode: () => void;
  onCopy: () => void;
  onPasswordChange: (value: string) => void;
}

export function DecodePanel({
  decodedText,
  decodedMode,
  decodePassword,
  isProcessing,
  onDecode,
  onCopy,
  onPasswordChange
}: DecodePanelProps) {
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="panel-heading">Decode Message</h2>
        <span className="status-pill">{decodedMode ? decodedMode : 'Ready'}</span>
      </div>
      <PasswordInput label="Decode password" value={decodePassword} onChange={onPasswordChange} />
      <button type="button" className="secondary-button w-full justify-center" onClick={onDecode} disabled={isProcessing}>
        <ScanLine className="h-5 w-5" aria-hidden="true" />
        {isProcessing ? 'Decoding' : 'Decode'}
      </button>
      <label className="block">
        <span className="form-label">Decoded output</span>
        <textarea
          className="field min-h-28 resize-y"
          readOnly
          value={decodedText}
          placeholder="Recovered message"
          aria-live="polite"
        />
      </label>
      <button
        type="button"
        className="icon-text-button w-full justify-center sm:w-auto"
        onClick={onCopy}
        disabled={!decodedText}
        title="Copy decoded message"
      >
        <Copy className="h-4 w-4" aria-hidden="true" />
        Copy decoded message
      </button>
    </section>
  );
}
