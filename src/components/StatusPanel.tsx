import { Activity, Lock, Shield, WifiOff } from 'lucide-react';
import { EncodeMode } from '../types/steganography';

interface StatusPanelProps {
  mode: EncodeMode;
  imageReady: boolean;
  processing: boolean;
  encodedReady: boolean;
}

export function StatusPanel({ mode, imageReady, processing, encodedReady }: StatusPanelProps) {
  const items = [
    { icon: WifiOff, label: 'Uploads', value: 'Zero data upload' },
    { icon: Lock, label: 'Encryption', value: mode === 'protected' ? 'AES-GCM enabled' : 'Plaintext mode' },
    { icon: Activity, label: 'Processing', value: processing ? 'Working locally' : 'Idle' },
    { icon: Shield, label: 'State', value: encodedReady ? 'Encoded output ready' : imageReady ? 'Image ready' : 'Awaiting image' }
  ];

  return (
    <section className="grid gap-3 sm:grid-cols-2" aria-label="Status indicators">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-slate-400">
              <Icon className="h-4 w-4 text-cyan" aria-hidden="true" />
              {item.label}
            </div>
            <p className="mt-2 text-sm font-semibold text-white">{item.value}</p>
          </div>
        );
      })}
    </section>
  );
}
