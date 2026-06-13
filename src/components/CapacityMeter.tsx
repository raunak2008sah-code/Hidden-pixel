import { HardDrive } from 'lucide-react';
import { formatBytes, percent } from '../utils/format';

interface CapacityMeterProps {
  capacity: number;
  required: number;
}

export function CapacityMeter({ capacity, required }: CapacityMeterProps) {
  const usedPercent = percent(required, capacity);
  const remaining = Math.max(capacity - required, 0);
  const isOver = required > capacity && capacity > 0;

  return (
    <section className="rounded-lg border border-white/10 bg-ink/40 p-4" aria-label="Capacity analysis">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <HardDrive className="h-4 w-4 text-cyan" aria-hidden="true" />
          Capacity analysis
        </div>
        <span className={isOver ? 'text-sm font-semibold text-danger' : 'text-sm font-semibold text-mint'}>
          {Math.round(usedPercent)}% used
        </span>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isOver ? 'bg-danger' : 'bg-gradient-to-r from-cyan via-electric to-mint'
          }`}
          style={{ width: `${isOver ? 100 : usedPercent}%` }}
        />
      </div>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-slate-400">Maximum</dt>
          <dd className="font-semibold text-white">{formatBytes(capacity)}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Used</dt>
          <dd className={`font-semibold ${isOver ? 'text-danger' : 'text-white'}`}>{formatBytes(required)}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Remaining</dt>
          <dd className={`font-semibold ${isOver ? 'text-danger' : 'text-white'}`}>{formatBytes(remaining)}</dd>
        </div>
      </dl>
    </section>
  );
}
