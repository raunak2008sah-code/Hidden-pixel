import { RotateCcw, ShieldCheck, Trash2 } from 'lucide-react';

interface ActionButtonsProps {
  canEncode: boolean;
  isProcessing: boolean;
  onEncode: () => void;
  onClear: () => void;
  onReset: () => void;
}

export function ActionButtons({ canEncode, isProcessing, onEncode, onClear, onReset }: ActionButtonsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
      <button type="button" className="primary-button justify-center" disabled={!canEncode || isProcessing} onClick={onEncode}>
        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        {isProcessing ? 'Encoding' : 'Encode'}
      </button>
      <button type="button" className="icon-button" onClick={onClear} title="Clear message" aria-label="Clear message">
        <Trash2 className="h-5 w-5" aria-hidden="true" />
      </button>
      <button type="button" className="icon-button" onClick={onReset} title="Reset workspace" aria-label="Reset workspace">
        <RotateCcw className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}
