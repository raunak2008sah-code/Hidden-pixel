export function LoadingOverlay({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 z-20 grid place-items-center rounded-lg bg-ink/72 backdrop-blur-sm" role="status">
      <div className="flex items-center gap-3 rounded-lg border border-cyan/25 bg-white/[0.08] px-4 py-3 text-sm font-semibold text-white shadow-glow">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan border-t-transparent" aria-hidden="true" />
        {label}
      </div>
    </div>
  );
}
