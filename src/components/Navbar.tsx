import { BookOpen, Cpu, LockKeyhole, Play, ShieldCheck, WifiOff } from 'lucide-react';
import { APP_NAME } from '../constants/app';
import { AppPage } from '../types/steganography';

interface NavbarProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const navItems: Array<{ page: AppPage; label: string }> = [
    { page: 'home', label: 'Home' },
    { page: 'workspace', label: 'Workspace' },
    { page: 'learn', label: 'Learn' },
    { page: 'security', label: 'Security' }
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 rounded-md text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
        >
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyan/40 bg-cyan/10 shadow-glow">
            <ShieldCheck className="h-5 w-5 text-cyan" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-base font-bold text-white">{APP_NAME}</span>
            <span className="block text-xs uppercase tracking-[0.22em] text-cyan/80">private pixels</span>
          </span>
        </button>
        <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-300 xl:flex">
          <span className="inline-flex items-center gap-1.5">
            <WifiOff className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
            Local only
          </span>
          <span className="h-4 w-px bg-white/15" />
          <span className="inline-flex items-center gap-1.5">
            <LockKeyhole className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
            AES-GCM
          </span>
          <span className="h-4 w-px bg-white/15" />
          <span className="inline-flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
            Browser engine
          </span>
        </div>
        <div className="hidden items-center gap-2 text-sm text-slate-300 md:flex">
          {navItems.map((item) => (
            <button
              key={item.page}
              type="button"
              className={`nav-link ${activePage === item.page ? 'nav-link-active' : ''}`}
              onClick={() => onNavigate(item.page)}
              aria-current={activePage === item.page ? 'page' : undefined}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="grid w-full min-w-0 flex-1 grid-cols-2 gap-1 text-sm text-slate-300 sm:grid-cols-4 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.page}
                type="button"
                className={`nav-link min-w-0 ${activePage === item.page ? 'nav-link-active' : ''}`}
                onClick={() => onNavigate(item.page)}
                aria-current={activePage === item.page ? 'page' : undefined}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigate(activePage === 'workspace' ? 'learn' : 'workspace')}
            className="hidden min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.08] px-3 py-2 text-sm font-semibold text-white transition hover:border-cyan/60 hover:bg-cyan/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan md:inline-flex"
          >
            {activePage === 'workspace' ? <BookOpen className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            <span className="hidden md:inline">{activePage === 'workspace' ? 'Read Guide' : 'Open Workspace'}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
