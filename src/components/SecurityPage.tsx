import { useState } from 'react';
import { ChevronDown, Cpu, FileImage, KeyRound, LockKeyhole, ServerOff, ShieldCheck, WifiOff } from 'lucide-react';

const securityModel = [
  { icon: WifiOff, title: 'No uploads', copy: 'Images stay in the browser. The app reads pixel data locally with canvas APIs.' },
  { icon: ServerOff, title: 'No server processing', copy: 'Encoding, decoding, and encryption run client-side instead of through a remote service.' },
  { icon: KeyRound, title: 'Password-derived keys', copy: 'Protected mode derives encryption keys with PBKDF2 using a random salt.' },
  { icon: LockKeyhole, title: 'AES-GCM payloads', copy: 'Message bytes are encrypted with AES-GCM using a unique IV before being embedded.' }
];

const encryptionSteps = ['Password', 'PBKDF2 salt', 'AES-GCM key', 'Unique IV', 'Encrypted payload', 'PNG export'];

const securityNotes = [
  {
    title: 'What stays local?',
    copy: 'The source image, decoded output, message text, and password are handled in the active browser session instead of being sent to an application server.'
  },
  {
    title: 'What does protected mode add?',
    copy: 'Protected mode encrypts the message before embedding, so recovering the payload also requires the password used during encoding.'
  },
  {
    title: 'What should users still watch?',
    copy: 'Anyone with the final image can inspect or attempt extraction. Treat encoded files as sensitive and avoid lossy recompression.'
  }
];

export function SecurityPage() {
  const [openNote, setOpenNote] = useState(0);

  return (
    <section className="page-shell">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="section-kicker">About security</p>
            <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">Designed around local trust boundaries</h1>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Hidden Pixel keeps sensitive image and message handling inside the browser, then uses Web Crypto for protected payloads.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Browser-only', 'AES-GCM', 'PBKDF2', 'PNG-first'].map((badge) => (
                <span key={badge} className="workspace-chip">{badge}</span>
              ))}
            </div>
          </div>

          <article className="diagram-panel rounded-lg border border-white/15 p-6">
            <div className="grid gap-3">
              {encryptionSteps.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cyan/30 bg-cyan/10 text-sm font-black text-cyan">
                    {index + 1}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-cyan/50 via-mint/40 to-transparent" aria-hidden="true" />
                  <span className="min-w-36 rounded-lg border border-white/10 bg-ink/60 px-3 py-2 text-sm font-bold text-white">{step}</span>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {securityModel.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="feature-card">
                <Icon className="h-7 w-7 text-cyan" aria-hidden="true" />
                <h2 className="mt-5 text-lg font-bold text-white">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.copy}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="glass-panel rounded-lg border border-white/15 p-6 shadow-glow">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg border border-mint/30 bg-mint/10">
                <ShieldCheck className="h-5 w-5 text-mint" aria-hidden="true" />
              </span>
              <h2 className="text-2xl font-black text-white">How encryption works</h2>
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              In protected mode, the message is encrypted before pixel embedding. A random salt supports password-based key derivation, and a random IV makes each AES-GCM encryption unique.
            </p>
            <dl className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="metric">
                <dt>Salt</dt>
                <dd>Random</dd>
              </div>
              <div className="metric">
                <dt>IV</dt>
                <dd>Unique</dd>
              </div>
              <div className="metric">
                <dt>Auth</dt>
                <dd>AES-GCM</dd>
              </div>
            </dl>
          </article>

          <article className="glass-panel rounded-lg border border-white/15 p-6 shadow-violet">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg border border-warning/30 bg-warning/10">
                <FileImage className="h-5 w-5 text-warning" aria-hidden="true" />
              </span>
              <h2 className="text-2xl font-black text-white">Why PNG is used</h2>
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              Steganography needs bit preservation. PNG is lossless, so the tiny channel changes used for payload storage survive export more reliably than lossy formats.
            </p>
            <div className="mt-5 grid gap-3">
              {['Lossless export', 'Reliable payload recovery', 'Better fit for LSB workflows'].map((item) => (
                <p key={item} className="rounded-md border border-white/10 bg-ink/45 p-3 text-sm font-semibold text-slate-200">{item}</p>
              ))}
            </div>
          </article>
        </div>

        <article className="mt-8 rounded-lg border border-cyan/20 bg-cyan/10 p-6">
          <div className="flex items-center gap-3">
            <Cpu className="h-6 w-6 text-cyan" aria-hidden="true" />
            <h2 className="text-xl font-black text-white">Security model summary</h2>
          </div>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-300">
            The strongest privacy property is locality: your source image, message, password, and decoded output are handled in the active browser session. Protected mode adds encryption before embedding, but the final image should still be shared thoughtfully.
          </p>
        </article>

        <section className="mt-8 grid gap-3" aria-label="Security details">
          {securityNotes.map((note, index) => {
            const isOpen = openNote === index;

            return (
              <article key={note.title} className="rounded-lg border border-white/10 bg-white/[0.045]">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-white transition hover:bg-cyan/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
                  onClick={() => setOpenNote(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{note.title}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-cyan transition ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {isOpen ? (
                  <p className="border-t border-white/10 px-5 pb-5 pt-4 text-sm leading-7 text-slate-300">{note.copy}</p>
                ) : null}
              </article>
            );
          })}
        </section>
      </div>
    </section>
  );
}
