import { APP_NAME } from '../constants/app';

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
      <p>{APP_NAME} runs fully in your browser with local canvas and Web Crypto APIs.</p>
    </footer>
  );
}
