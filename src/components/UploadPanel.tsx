import { ImageUp, RefreshCw } from 'lucide-react';
import { DragEvent, useRef, useState } from 'react';
import { ImageDetails } from '../types/steganography';
import { SUPPORTED_IMAGE_HINT } from '../constants/app';

interface UploadPanelProps {
  image: ImageDetails | null;
  status: string;
  error: string | null;
  isLoading: boolean;
  onFile: (file: File) => void;
}

export function UploadPanel({ image, status, error, isLoading, onFile }: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const pickFile = () => inputRef.current?.click();

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files.item(0);
    if (file) {
      onFile(file);
    }
  };

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="panel-heading">Image Upload</h2>
        <span className="status-pill">{status}</span>
      </div>
      <div
        className={`upload-zone ${isDragging ? 'upload-zone-active' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={pickFile}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            pickFile();
          }
        }}
        aria-label="Upload image"
        aria-describedby="upload-help"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.item(0);
            if (file) {
              onFile(file);
            }
            event.currentTarget.value = '';
          }}
        />
        <ImageUp className="h-9 w-9 text-cyan" aria-hidden="true" />
        <div>
          <p className="font-semibold text-white">{isLoading ? 'Reading pixels' : 'Drop or select an image'}</p>
          <p id="upload-help" className="mt-1 text-sm leading-6 text-slate-400">
            {SUPPORTED_IMAGE_HINT}
          </p>
        </div>
      </div>
      {error ? (
        <p className="mt-3 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-rose-100">{error}</p>
      ) : null}
      {image ? (
        <button
          type="button"
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cyan transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
          onClick={pickFile}
          aria-label="Choose a different image"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Re-upload image
        </button>
      ) : null}
    </section>
  );
}
