import {
  Binary,
  ChartNoAxesColumnIncreasing,
  Eye,
  FileKey2,
  Fingerprint,
  GlobeLock,
  Image,
  LockKeyhole
} from 'lucide-react';

const features = [
  { icon: Binary, title: 'Encode Messages', copy: 'Write private text into image pixel data with a guided local workflow.' },
  { icon: Eye, title: 'Decode Messages', copy: 'Recover Hidden Pixel payloads from source or newly encoded images.' },
  { icon: FileKey2, title: 'Password Protection', copy: 'Use protected mode when the message needs an extra layer of secrecy.' },
  { icon: LockKeyhole, title: 'AES Encryption', copy: 'Protected payloads use browser Web Crypto with AES-GCM.' },
  { icon: ChartNoAxesColumnIncreasing, title: 'Capacity Analysis', copy: 'Preview required bytes, available capacity, and remaining headroom.' },
  { icon: Fingerprint, title: 'Browser Privacy', copy: 'Images and messages are processed in the active browser session.' },
  { icon: GlobeLock, title: 'Zero Uploads', copy: 'No server round-trip is required for encoding or decoding.' },
  { icon: Image, title: 'Multi-Format Support', copy: 'Load common browser-supported image formats and export lossless PNG.' }
];

export function FeatureCards() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="section-kicker">Capability matrix</p>
        <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">Built for private image intelligence</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          A focused toolset for hiding, protecting, analyzing, and recovering messages without leaving the browser.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <article key={feature.title} className="feature-card">
              <Icon className="h-7 w-7 text-cyan" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-bold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{feature.copy}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
