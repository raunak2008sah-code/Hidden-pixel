import { Download, FileImage } from 'lucide-react';
import { formatBytes } from '../utils/format';

interface DownloadPanelProps {
  encodedUrl: string | null;
  encodedSize: number;
}

export function DownloadPanel({ encodedUrl, encodedSize }: DownloadPanelProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-ink/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileImage className="h-5 w-5 text-cyan" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-semibold text-white">Encoded Image</h2>
            <p className="text-xs text-slate-400">{encodedUrl ? formatBytes(encodedSize) : 'No export yet'}</p>
          </div>
        </div>
        {encodedUrl ? (
          <a className="icon-button" href={encodedUrl} download="hidden-pixel-encoded.png" title="Download encoded image" aria-label="Download encoded image">
            <Download className="h-5 w-5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
      {!encodedUrl ? (
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Encoded PNG downloads appear here after a successful encode.
        </p>
      ) : null}
    </section>
  );
}
