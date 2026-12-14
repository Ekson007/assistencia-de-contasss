import { cn } from '@/lib/utils';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" className={cn('h-9 w-9', className)}>
      <defs>
        <linearGradient id="logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1A2B4D" />
          <stop offset="1" stopColor="#0D1117" />
        </linearGradient>
        <linearGradient id="logo-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6AA5FF" />
          <stop offset="1" stopColor="#2F7BFF" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill="url(#logo-bg)" />
      <circle cx="256" cy="256" r="136" fill="none" stroke="url(#logo-ring)" strokeWidth="32" />
      <path d="M196 262l44 44 84-96" fill="none" stroke="#22C55E" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <LogoMark />
      <span className="font-display text-[15px] font-semibold leading-tight tracking-tight">
        Assistência
        <br />
        de Contas
      </span>
    </div>
  );
}
