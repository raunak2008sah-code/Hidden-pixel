import { Activity, CheckCircle2, FileImage, HardDrive, Image as ImageIcon, LockKeyhole, ScanLine } from 'lucide-react';
import { EncodeMode, ImageDetails } from '../types/steganography';
import { formatBytes, percent } from '../utils/format';

interface ImageInsightsProps {
  image: ImageDetails | null;
  capacity: number;
  required: number;
  mode: EncodeMode;
  encodedReady: boolean;
}

function imageFormat(image: ImageDetails | null): string {
  if (!image) {
    return 'Waiting';
  }

  if (image.file.type) {
    return image.file.type.replace('image/', '').toUpperCase();
  }

  const extension = image.file.name.split('.').pop();
  return extension ? extension.toUpperCase() : 'Image';
}

export function ImageInsights({ image, capacity, required, mode, encodedReady }: ImageInsightsProps) {
  const remaining = Math.max(capacity - required, 0);
  const usage = percent(required, capacity);
  const isOver = required > capacity && capacity > 0;
  const stats = [
    {
      icon: ImageIcon,
      label: 'Dimensions',
      value: image ? `${image.width} x ${image.height}` : 'No image'
    },
    {
      icon: FileImage,
      label: 'Format',
      value: imageFormat(image)
    },
    {
      icon: HardDrive,
      label: 'File size',
      value: image ? formatBytes(image.size) : '0 B'
    },
    {
      icon: ScanLine,
      label: 'Capacity',
      value: formatBytes(capacity)
    },
    {
      icon: Activity,
      label: 'Remaining',
      value: formatBytes(remaining)
    },
    {
      icon: CheckCircle2,
      label: 'Status',
      value: encodedReady ? 'Encoded PNG ready' : image ? 'Ready to encode' : 'Awaiting upload'
    }
  ];

  return (
    <section className="glass-panel rounded-lg border border-white/15 p-5 shadow-glow sm:p-6" aria-label="Image information">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="section-kicker">Image intelligence</p>
          <h2 className="mt-2 text-2xl font-black text-white">Preview telemetry</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Upload an image to inspect capacity, file traits, and export readiness before writing to pixels.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/10 px-3 py-1.5 text-sm font-semibold text-mint">
          <LockKeyhole className="h-4 w-4" aria-hidden="true" />
          {mode === 'protected' ? 'AES-GCM mode' : 'Standard mode'}
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="metric metric-rich">
              <Icon className="h-4 w-4 text-cyan" aria-hidden="true" />
              <div>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 rounded-lg border border-white/10 bg-ink/45 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white">Capacity usage</h3>
            <p className="mt-1 text-xs text-slate-400">{formatBytes(required)} selected out of {formatBytes(capacity)}</p>
          </div>
          <strong className={isOver ? 'text-sm text-danger' : 'text-sm text-mint'}>{Math.round(usage)}%</strong>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full transition-all duration-700 ${isOver ? 'bg-danger' : 'bg-gradient-to-r from-cyan via-mint to-warning'}`}
            style={{ width: `${isOver ? 100 : usage}%` }}
          />
        </div>
      </div>
    </section>
  );
}
