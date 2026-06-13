import { Binary, BookOpen, Eye, History, Layers3, ShieldCheck, Sparkles, TriangleAlert } from 'lucide-react';

const basics = [
  {
    icon: BookOpen,
    title: 'What steganography means',
    copy: 'Steganography hides the presence of a message by embedding it inside an ordinary carrier, such as an image.'
  },
  {
    icon: History,
    title: 'Why it exists',
    copy: 'It has long been used for discreet communication, watermarking, and protecting metadata without changing the visible surface.'
  },
  {
    icon: ShieldCheck,
    title: 'Where it helps',
    copy: 'Private notes, provenance signals, training examples, and controlled demonstrations of data hiding all benefit from a visual carrier.'
  }
];

const benefits = ['Privacy-preserving notes', 'Data hiding workflows', 'Digital watermarking', 'Security education'];
const limitations = ['Capacity is finite', 'Lossy compression can destroy payloads', 'Large payloads can become detectable', 'PNG is the safest export path'];

export function LearnPage() {
  return (
    <section className="page-shell">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="section-kicker">Learn</p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">Understand image steganography</h1>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Hidden Pixel uses least significant bit encoding: small changes in pixel data carry a message while the image remains visually familiar.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {basics.map((item) => {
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

        <div className="mt-8 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="glass-panel rounded-lg border border-white/15 p-6 shadow-glow">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg border border-cyan/30 bg-cyan/10">
                <Binary className="h-5 w-5 text-cyan" aria-hidden="true" />
              </span>
              <div>
                <p className="section-kicker">How LSB works</p>
                <h2 className="text-2xl font-black text-white">Pixels carry quiet bits</h2>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              Each pixel has color channels. LSB encoding changes the smallest bit in selected channels so the numeric pixel data stores the payload while the visible color shift stays tiny.
            </p>
            <div className="mt-6 grid gap-3">
              {['Read RGB channel data', 'Write payload bits into low-order positions', 'Scan the same positions to recover the message'].map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-cyan text-sm font-black text-ink">{index + 1}</span>
                  <span className="text-sm font-semibold text-white">{step}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="diagram-panel rounded-lg border border-white/15 p-6">
            <svg viewBox="0 0 640 360" role="img" aria-label="Least significant bit encoding diagram" className="h-full min-h-[20rem] w-full">
              <defs>
                <linearGradient id="pixelFlow" x1="0" x2="1" y1="0" y2="1">
                  <stop stopColor="#34d6ff" />
                  <stop offset="0.5" stopColor="#53f5c7" />
                  <stop offset="1" stopColor="#f8c14a" />
                </linearGradient>
              </defs>
              <rect width="640" height="360" rx="22" fill="#07111f" />
              <g opacity="0.35">
                {Array.from({ length: 12 }).map((_, row) =>
                  Array.from({ length: 18 }).map((__, col) => (
                    <rect key={`${row}-${col}`} x={38 + col * 31} y={32 + row * 24} width="16" height="16" rx="4" fill={col % 3 === 0 ? '#34d6ff' : col % 3 === 1 ? '#53f5c7' : '#8b5cf6'} />
                  ))
                )}
              </g>
              <path d="M96 278 C180 218 229 215 302 246 C390 282 443 220 542 92" fill="none" stroke="url(#pixelFlow)" strokeWidth="8" strokeLinecap="round" />
              <g fill="#030712" stroke="#34d6ff" strokeWidth="2">
                <rect x="76" y="240" width="112" height="58" rx="14" />
                <rect x="264" y="216" width="112" height="58" rx="14" />
                <rect x="452" y="68" width="112" height="58" rx="14" />
              </g>
              <g fill="#ffffff" fontFamily="Inter, system-ui" fontSize="18" fontWeight="700">
                <text x="104" y="275">Image</text>
                <text x="294" y="251">Bits</text>
                <text x="476" y="103">Payload</text>
              </g>
            </svg>
          </article>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="rounded-lg border border-mint/20 bg-mint/10 p-6">
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-mint" aria-hidden="true" />
              <h2 className="text-xl font-black text-white">Benefits</h2>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {benefits.map((item) => <p key={item} className="rounded-md border border-white/10 bg-ink/45 p-3 text-sm font-semibold text-slate-200">{item}</p>)}
            </div>
          </article>
          <article className="rounded-lg border border-warning/25 bg-warning/10 p-6">
            <div className="flex items-center gap-3">
              <TriangleAlert className="h-6 w-6 text-warning" aria-hidden="true" />
              <h2 className="text-xl font-black text-white">Limitations</h2>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {limitations.map((item) => <p key={item} className="rounded-md border border-white/10 bg-ink/45 p-3 text-sm font-semibold text-slate-200">{item}</p>)}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
