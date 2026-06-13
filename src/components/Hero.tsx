import { ArrowRight, FileImage, LockKeyhole, Radar, ShieldCheck, Sparkles, WifiOff } from 'lucide-react';
import { APP_NAME } from '../constants/app';
import { AppPage } from '../types/steganography';

export function Hero({ onNavigate }: { onNavigate: (page: AppPage) => void }) {
  const highlights = [
    { icon: WifiOff, label: 'Zero uploads' },
    { icon: Radar, label: 'Browser processing' },
    { icon: LockKeyhole, label: 'Password protection' },
    { icon: ShieldCheck, label: 'AES-GCM encryption' },
    { icon: FileImage, label: 'PNG export' }
  ];

  return (
    <section className="relative isolate overflow-hidden px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8">
      <div className="hero-grid absolute inset-0 -z-20" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(3,7,18,0.98),rgba(7,17,31,0.82)_48%,rgba(3,7,18,0.96))]" aria-hidden="true" />
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-raster">
          {Array.from({ length: 84 }).map((_, index) => (
            <span key={index} className={index % 7 === 0 ? 'is-hot' : index % 5 === 0 ? 'is-warm' : ''} />
          ))}
        </div>
        <div className="hero-scanline" />
        <div className="hero-node hero-node-a">AES</div>
        <div className="hero-node hero-node-b">LSB</div>
        <div className="hero-node hero-node-c">PNG</div>
      </div>
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1.5 text-sm font-semibold text-cyan">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {APP_NAME}
          </p>
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
            Future-Ready Image Steganography
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
            Securely hide and recover messages inside images using browser-based steganography and optional AES-GCM encryption.
          </p>
          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <button type="button" className="primary-button justify-center" onClick={() => onNavigate('workspace')}>
              <LockKeyhole className="h-5 w-5" aria-hidden="true" />
              Open Workspace
            </button>
            <button type="button" className="secondary-button justify-center" onClick={() => onNavigate('learn')}>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
              Learn the Method
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="hero-signal">
                <Icon className="h-5 w-5 text-cyan" aria-hidden="true" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_0.85fr_0.7fr]">
          <div className="security-console min-h-40 rounded-lg border border-white/10 p-5">
            <p className="section-kicker">Live workflow</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              {['Upload image', 'Write message', 'Encode bits', 'Export PNG'].map((step, index) => (
                <div key={step} className="rounded-md border border-white/10 bg-ink/55 p-3">
                  <span className="text-xs font-bold text-cyan">0{index + 1}</span>
                  <p className="mt-2 text-sm font-bold text-white">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="security-console rounded-lg border border-white/10 p-5">
            <p className="section-kicker">Payload model</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {['Image', 'Bits', 'Cipher', 'PNG'].map((item) => (
                <span key={item} className="rounded-md border border-white/10 bg-white/[0.05] px-3 py-2 text-sm font-bold text-white">{item}</span>
              ))}
            </div>
          </div>
          <div className="security-console rounded-lg border border-white/10 p-5">
            <p className="section-kicker">Trust boundary</p>
            <p className="mt-5 text-3xl font-black text-white">Local</p>
            <p className="mt-2 text-sm text-slate-400">No server upload path is required.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
