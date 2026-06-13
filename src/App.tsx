import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, ImagePlus, LockKeyhole, Route, ScanLine, ShieldCheck } from 'lucide-react';
import { ActionButtons } from './components/ActionButtons';
import { CapacityMeter } from './components/CapacityMeter';
import { DecodePanel } from './components/DecodePanel';
import { DownloadPanel } from './components/DownloadPanel';
import { FeatureCards } from './components/FeatureCards';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ImageInsights } from './components/ImageInsights';
import { LearnPage } from './components/LearnPage';
import { LoadingOverlay } from './components/LoadingOverlay';
import { MessageInput } from './components/MessageInput';
import { ModeSelector } from './components/ModeSelector';
import { Navbar } from './components/Navbar';
import { PasswordInput } from './components/PasswordInput';
import { PreviewPanel } from './components/PreviewPanel';
import { SecurityPage } from './components/SecurityPage';
import { StatusPanel } from './components/StatusPanel';
import { UploadPanel } from './components/UploadPanel';
import { ToastProvider, useToast } from './providers/ToastProvider';
import { AppPage, EncodeMode, StegError } from './types/steganography';
import { encodeUtf8 } from './utils/crypto';
import { imageDataToPngBlob } from './utils/image';
import {
  createPayload,
  decodePayload,
  encodePayloadIntoImage,
  estimatePayloadBytes,
  extractPayload,
  getImageCapacityBytes
} from './utils/steganography';
import { useImageFile } from './hooks/useImageFile';

function basePath(): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '');
}

function stripBasePath(pathname: string): string {
  const base = basePath();

  if (base && pathname === base) {
    return '/';
  }

  if (base && pathname.startsWith(`${base}/`)) {
    return pathname.slice(base.length) || '/';
  }

  return pathname;
}

function withBasePath(pathname: string): string {
  const base = basePath();
  return base ? `${base}${pathname}` : pathname;
}

function currentPathname(): string {
  const redirectPath = window.location.search.match(/^\?\/([^&]*)/);

  if (redirectPath) {
    const restoredPath = `/${redirectPath[1].replace(/~and~/g, '&')}`;
    window.history.replaceState({}, '', `${withBasePath(restoredPath)}${window.location.hash}`);
    return restoredPath;
  }

  return stripBasePath(window.location.pathname);
}

function pageFromPath(pathname: string): AppPage {
  if (pathname === '/workspace') {
    return 'workspace';
  }

  if (pathname === '/features') {
    return 'learn';
  }

  if (pathname === '/learn') {
    return 'learn';
  }

  if (pathname === '/security') {
    return 'security';
  }

  return 'home';
}

function pathFromPage(page: AppPage): string {
  if (page === 'workspace') {
    return '/workspace';
  }

  if (page === 'learn') {
    return '/learn';
  }

  if (page === 'security') {
    return '/security';
  }

  return '/';
}

function AppContent() {
  const { notify } = useToast();
  const { image, isLoading, error, status, chooseFile, resetImage } = useImageFile();
  const [activePage, setActivePage] = useState<AppPage>(() => pageFromPath(currentPathname()));
  const [mode, setMode] = useState<EncodeMode>('standard');
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');
  const [decodePassword, setDecodePassword] = useState('');
  const [decodedText, setDecodedText] = useState('');
  const [decodedMode, setDecodedMode] = useState<EncodeMode | null>(null);
  const [encodedImageData, setEncodedImageData] = useState<ImageData | null>(null);
  const [encodedUrl, setEncodedUrl] = useState<string | null>(null);
  const [encodedSize, setEncodedSize] = useState(0);
  const [processing, setProcessing] = useState(false);

  const messageBytes = useMemo(() => encodeUtf8(message).byteLength, [message]);
  const capacity = image ? getImageCapacityBytes(image.width, image.height) : 0;
  const requiredBytes = message ? estimatePayloadBytes(message, mode) : 0;
  const canEncode = Boolean(image && message.trim() && requiredBytes <= capacity && (mode === 'standard' || password));
  const activeImageData = encodedImageData ?? image?.imageData ?? null;

  useEffect(() => {
    const handlePopState = () => setActivePage(pageFromPath(currentPathname()));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (page: AppPage) => {
    const path = pathFromPage(page);
    setActivePage(page);

    const fullPath = withBasePath(path);

    if (window.location.pathname !== fullPath) {
      window.history.pushState({}, '', fullPath);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearEncodedOutput = () => {
    setEncodedUrl((current) => {
      if (current) {
        URL.revokeObjectURL(current);
      }

      return null;
    });
    setEncodedImageData(null);
    setEncodedSize(0);
  };

  const handleFile = async (file: File) => {
    clearEncodedOutput();
    setDecodedText('');
    setDecodedMode(null);
    await chooseFile(file);
  };

  const resetWorkspace = () => {
    clearEncodedOutput();
    resetImage();
    setMessage('');
    setPassword('');
    setDecodePassword('');
    setDecodedText('');
    setDecodedMode(null);
    notify({ kind: 'info', title: 'Workspace reset', description: 'The local image and message state were cleared.' });
  };

  const clearMessage = () => {
    setMessage('');
    setPassword('');
    notify({ kind: 'info', title: 'Message cleared' });
  };

  const handleEncode = async () => {
    if (!image) {
      notify({ kind: 'warning', title: 'Upload an image first' });
      return;
    }

    if (!message.trim()) {
      notify({ kind: 'warning', title: 'Message is empty' });
      return;
    }

    if (mode === 'protected' && !password) {
      notify({ kind: 'warning', title: 'Password required', description: 'Protected mode needs a password before encoding.' });
      return;
    }

    if (requiredBytes > capacity) {
      notify({ kind: 'error', title: 'Capacity exceeded', description: 'Use a larger image or shorten the message.' });
      return;
    }

    setProcessing(true);
    try {
      const payload = await createPayload(message, mode, password);
      const encoded = encodePayloadIntoImage(image.imageData, payload);
      const blob = await imageDataToPngBlob(encoded);
      const url = URL.createObjectURL(blob);

      clearEncodedOutput();
      setEncodedImageData(encoded);
      setEncodedUrl(url);
      setEncodedSize(blob.size);
      setDecodedText('');
      setDecodedMode(null);
      notify({
        kind: 'success',
        title: 'Message encoded',
        description: 'A new lossless PNG is ready to download.'
      });
    } catch (caught) {
      const messageText = caught instanceof StegError ? caught.message : 'Encoding failed unexpectedly.';
      notify({ kind: 'error', title: 'Encoding failed', description: messageText });
    } finally {
      setProcessing(false);
    }
  };

  const handleDecode = async () => {
    if (!activeImageData) {
      notify({ kind: 'warning', title: 'Upload an image first' });
      return;
    }

    setProcessing(true);
    try {
      const parsed = extractPayload(activeImageData);
      const result = await decodePayload(parsed, decodePassword);
      setDecodedText(result.message);
      setDecodedMode(result.mode);
      notify({
        kind: 'success',
        title: 'Message decoded',
        description: result.mode === 'protected' ? 'Password-protected payload recovered.' : 'Plaintext payload recovered.'
      });
    } catch (caught) {
      const messageText = caught instanceof StegError ? caught.message : 'Decoding failed unexpectedly.';
      notify({ kind: 'error', title: 'Decoding failed', description: messageText });
    } finally {
      setProcessing(false);
    }
  };

  const copyDecodedMessage = async () => {
    if (!decodedText) {
      return;
    }

    await navigator.clipboard.writeText(decodedText);
    notify({ kind: 'success', title: 'Decoded message copied' });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-slate-100">
      <a href="#main-content" className="skip-link">
        Skip to workspace
      </a>
      <Navbar activePage={activePage} onNavigate={navigate} />
      <main id="main-content">
        {activePage === 'home' ? (
          <>
            <Hero onNavigate={navigate} />
            <FeatureCards />
          </>
        ) : null}
        {activePage === 'workspace' ? (
          <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <div className="mb-6 grid gap-5 lg:grid-cols-[1fr_0.95fr] lg:items-stretch">
              <div className="min-w-0">
                <p className="section-kicker">Secure workspace</p>
                <h1 className="mt-2 max-w-full break-words text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                  Image steganography command center
                </h1>
                <p className="mt-3 max-w-2xl break-words text-sm leading-6 text-slate-400">
                  Upload an image, inspect capacity, encode private text, export a lossless PNG, and decode payloads from one organized workspace.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="workspace-chip">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Local canvas
                  </span>
                  <span className="workspace-chip">
                    <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                    Optional password
                  </span>
                  <span className="workspace-chip">
                    <ScanLine className="h-4 w-4" aria-hidden="true" />
                    Pixel payload scan
                  </span>
                </div>
              </div>
              <div className="security-console min-w-0 rounded-lg border border-white/10 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="section-kicker">Session status</p>
                    <p className="mt-1 text-sm text-slate-400">Track the current encode or decode session.</p>
                  </div>
                  <Route className="h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  <div className="workspace-stat">
                    <span>Mode</span>
                    <strong>{mode === 'protected' ? 'Protected' : 'Standard'}</strong>
                  </div>
                  <div className="workspace-stat">
                    <span>Image</span>
                    <strong>{image ? 'Ready' : 'Waiting'}</strong>
                  </div>
                  <div className="workspace-stat">
                    <span>Output</span>
                    <strong>{encodedUrl ? 'PNG ready' : 'None'}</strong>
                  </div>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="workspace-note">
                    <ImagePlus className="h-4 w-4 text-mint" aria-hidden="true" />
                    <span>Use PNG output for lossless sharing.</span>
                  </div>
                  <div className="workspace-note">
                    <CheckCircle2 className="h-4 w-4 text-mint" aria-hidden="true" />
                    <span>No upload step is required.</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {['Upload image', 'Write message', 'Encode pixels', 'Decode payload'].map((item, index) => (
                <div key={item} className="workflow-card">
                  <span className="text-xs font-semibold text-cyan">Step 0{index + 1}</span>
                  <p className="mt-2 text-sm font-bold text-white">{item}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
              <div className="glass-panel relative rounded-lg border border-white/15 p-5 shadow-violet sm:p-6">
                {processing || isLoading ? <LoadingOverlay label={processing ? 'Processing locally' : 'Loading image'} /> : null}
                <PreviewPanel image={image} encodedUrl={encodedUrl} />
              </div>
              <div className="space-y-5">
                <ImageInsights image={image} capacity={capacity} required={requiredBytes} mode={mode} encodedReady={Boolean(encodedUrl)} />
                <div className="glass-panel rounded-lg border border-white/15 p-5 shadow-glow">
                  <UploadPanel image={image} status={status} error={error} isLoading={isLoading} onFile={handleFile} />
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-2">
              <div className="glass-panel relative space-y-6 rounded-lg border border-white/15 p-5 shadow-glow sm:p-6">
                {processing || isLoading ? <LoadingOverlay label={processing ? 'Processing locally' : 'Loading image'} /> : null}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="section-kicker">Encoder</p>
                    <h2 className="mt-2 text-2xl font-black text-white">Hide a message</h2>
                  </div>
                  <span className="status-pill">{mode === 'protected' ? 'Protected' : 'Standard'}</span>
                </div>
                <ModeSelector mode={mode} onChange={setMode} />
                <MessageInput value={message} byteCount={messageBytes} onChange={setMessage} />
                {mode === 'protected' ? (
                  <PasswordInput label="Encoding password" value={password} required autoComplete="new-password" onChange={setPassword} />
                ) : null}
                <CapacityMeter capacity={capacity} required={requiredBytes} />
                <ActionButtons
                  canEncode={canEncode}
                  isProcessing={processing}
                  onEncode={handleEncode}
                  onClear={clearMessage}
                  onReset={resetWorkspace}
                />
              </div>

              <div className="glass-panel relative space-y-6 rounded-lg border border-white/15 p-5 shadow-violet sm:p-6">
                {processing ? <LoadingOverlay label="Analyzing payload" /> : null}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="section-kicker">Decoder</p>
                    <h2 className="mt-2 text-2xl font-black text-white">Recover a payload</h2>
                  </div>
                  {encodedUrl ? (
                    <a className="icon-button" href={encodedUrl} download="hidden-pixel-encoded.png" title="Download encoded image" aria-label="Download encoded image">
                      <Download className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
                <StatusPanel mode={mode} imageReady={Boolean(image)} processing={processing || isLoading} encodedReady={Boolean(encodedUrl)} />
                <DecodePanel
                  decodedText={decodedText}
                  decodedMode={decodedMode}
                  decodePassword={decodePassword}
                  isProcessing={processing}
                  onDecode={handleDecode}
                  onCopy={copyDecodedMessage}
                  onPasswordChange={setDecodePassword}
                />
                <DownloadPanel encodedUrl={encodedUrl} encodedSize={encodedSize} />
              </div>
            </div>
          </section>
        ) : null}
        {activePage === 'learn' ? <LearnPage /> : null}
        {activePage === 'security' ? <SecurityPage /> : null}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}
