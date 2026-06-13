import { ImageIcon } from 'lucide-react';
import { ImageDetails } from '../types/steganography';

interface PreviewPanelProps {
  image: ImageDetails | null;
  encodedUrl: string | null;
}

export function PreviewPanel({ image, encodedUrl }: PreviewPanelProps) {
  const src = encodedUrl ?? image?.url ?? null;

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="panel-heading">Image Preview</h2>
        <span className="status-pill">{encodedUrl ? 'Encoded PNG' : image ? 'Source image' : 'Empty'}</span>
      </div>
      <div className="preview-frame">
        {src ? (
          <img
            src={src}
            alt={encodedUrl ? 'Encoded image preview' : 'Uploaded image preview'}
            className="max-h-[18rem] w-full object-contain sm:max-h-[24rem] xl:max-h-[34rem]"
          />
        ) : (
          <div className="grid min-h-52 place-items-center text-center text-slate-400 sm:min-h-72">
            <div>
              <ImageIcon className="mx-auto h-12 w-12 text-cyan/70" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-slate-300">No image selected</p>
              <p className="mt-1 text-xs text-slate-500">Upload an image to preview source and encoded output.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
