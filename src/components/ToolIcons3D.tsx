import { ToolDefinition } from '../data/tools';
import { Play, CheckCircle2, Eye, Layers, Maximize2, Type } from 'lucide-react';

export function ToolIcon3D({ id, size = 56 }: { id: ToolDefinition['id']; size?: number }) {
  switch (id) {
    case 'preview-studio':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0 drop-shadow-[0_10px_18px_rgba(67,136,232,0.28)]"
        >
          <defs>
            <linearGradient id="tp-frame" x1="8" y1="10" x2="56" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#68A8FF" />
              <stop offset="100%" stopColor="#2664CC" />
            </linearGradient>
            <linearGradient id="tp-red" x1="32" y1="30" x2="58" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF525B" />
              <stop offset="100%" stopColor="#D81621" />
            </linearGradient>
          </defs>
          <rect x="6" y="13" width="44" height="34" rx="9" fill="#174494" />
          <rect x="6" y="10" width="44" height="34" rx="9" fill="url(#tp-frame)" />
          <rect x="11" y="15" width="34" height="24" rx="5" fill="#EBF3FE" />
          <path d="M11 33L21 23L29 31L35 26L45 35V34C45 36.7614 42.7614 39 40 39H16C13.2386 39 11 36.7614 11 34V33Z" fill="#4388E8" />
          <circle cx="34" cy="21" r="3.5" fill="#FFD166" />
          <rect x="33" y="34" width="25" height="19" rx="6" fill="#9E0B14" />
          <rect x="33" y="32" width="25" height="19" rx="6" fill="url(#tp-red)" />
          <path d="M43 37.5L51 41.5L43 45.5V37.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'thumbnail-comparison':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0 drop-shadow-[0_10px_18px_rgba(7,27,70,0.22)]"
        >
          <defs>
            <linearGradient id="tc-left" x1="6" y1="12" x2="32" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E3F8A" />
              <stop offset="100%" stopColor="#071B46" />
            </linearGradient>
            <linearGradient id="tc-right" x1="32" y1="14" x2="58" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#65A6FF" />
              <stop offset="100%" stopColor="#2D6ED8" />
            </linearGradient>
          </defs>
          <rect x="5" y="15" width="24" height="35" rx="7" fill="#04102B" />
          <rect x="5" y="12" width="24" height="35" rx="7" fill="url(#tc-left)" />
          <rect x="9" y="17" width="16" height="12" rx="3" fill="#4388E8" fillOpacity="0.65" />
          <rect x="9" y="33" width="16" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.8" />
          <rect x="9" y="39" width="11" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.45" />

          <rect x="35" y="17" width="24" height="35" rx="7" fill="#1C4BA6" />
          <rect x="35" y="14" width="24" height="35" rx="7" fill="url(#tc-right)" />
          <rect x="39" y="19" width="16" height="12" rx="3" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="39" y="35" width="16" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="39" y="41" width="10" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.55" />

          <circle cx="32" cy="31" r="10" fill="#F5222D" />
          <path d="M27.5 29H36.5M34 26.5L36.5 29L34 31.5M36.5 33.5H27.5M30 31L27.5 33.5L30 36" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'size-checker':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0 drop-shadow-[0_10px_18px_rgba(67,136,232,0.26)]"
        >
          <defs>
            <linearGradient id="ts-bg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6AA9FF" />
              <stop offset="100%" stopColor="#2866CF" />
            </linearGradient>
          </defs>
          <rect x="8" y="14" width="48" height="38" rx="9" fill="#174494" />
          <rect x="8" y="11" width="48" height="38" rx="9" fill="url(#ts-bg)" />
          <rect x="14" y="17" width="36" height="26" rx="5" fill="#FFFFFF" fillOpacity="0.95" />
          <path d="M21 24H27M21 24V30M43 36H37M43 36V30M21 24L29 31M43 36L35 29" stroke="#071B46" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="48" cy="44" r="10" fill="#F5222D" />
          <path d="M44 44.2L46.7 46.9L52.2 41.4" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'title-checker':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0 drop-shadow-[0_10px_18px_rgba(245,34,45,0.28)]"
        >
          <defs>
            <linearGradient id="tt-red" x1="8" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF525B" />
              <stop offset="100%" stopColor="#D61420" />
            </linearGradient>
            <linearGradient id="tt-pen" x1="36" y1="26" x2="56" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4388E8" />
              <stop offset="100%" stopColor="#071B46" />
            </linearGradient>
          </defs>
          <rect x="8" y="14" width="40" height="40" rx="10" fill="#9E0B14" />
          <rect x="8" y="10" width="40" height="40" rx="10" fill="url(#tt-red)" />
          <path d="M18 22H38M28 22V41" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M35 49L38 41L50 29L56 35L44 47L35 49Z" fill="url(#tt-pen)" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M47 32L53 38" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'title-comparison':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0 drop-shadow-[0_10px_18px_rgba(7,27,70,0.22)]"
        >
          <defs>
            <linearGradient id="tco-top" x1="8" y1="10" x2="56" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1B3C82" />
              <stop offset="100%" stopColor="#071B46" />
            </linearGradient>
          </defs>
          <rect x="8" y="14" width="48" height="17" rx="6" fill="#04102B" />
          <rect x="8" y="11" width="48" height="17" rx="6" fill="url(#tco-top)" />
          <rect x="14" y="17.5" width="24" height="4" rx="2" fill="#FFFFFF" />
          <circle cx="48" cy="19.5" r="3" fill="#4388E8" />

          <rect x="8" y="38" width="48" height="17" rx="6" fill="#2560C4" />
          <rect x="8" y="35" width="48" height="17" rx="6" fill="#4388E8" />
          <rect x="14" y="41.5" width="30" height="4" rx="2" fill="#FFFFFF" />

          <circle cx="49" cy="43.5" r="6" fill="#F5222D" />
          <path d="M46.5 43.5L48.3 45.3L51.8 41.8" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'readability-checker':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0 drop-shadow-[0_10px_18px_rgba(67,136,232,0.28)]"
        >
          <defs>
            <linearGradient id="tr-eye" x1="8" y1="16" x2="56" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#071B46" />
              <stop offset="100%" stopColor="#1B4696" />
            </linearGradient>
          </defs>
          <rect x="8" y="14" width="48" height="39" rx="12" fill="#174494" />
          <rect x="8" y="10" width="48" height="39" rx="12" fill="url(#tr-eye)" />
          <path
            d="M15 29.5C19.5 22 25.2 19 32 19C38.8 19 44.5 22 49 29.5C44.5 37 38.8 40 32 40C25.2 40 19.5 37 15 29.5Z"
            fill="#FFFFFF"
          />
          <circle cx="32" cy="29.5" r="7.5" fill="#4388E8" />
          <circle cx="32" cy="29.5" r="3.8" fill="#071B46" />
          <circle cx="34.5" cy="27" r="1.8" fill="#FFFFFF" />
          <circle cx="50" cy="43" r="9" fill="#F5222D" />
          <path d="M46 43H54M50 39V47" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function HeroCreatorWorkspace3D() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] perspective-1000 select-none" aria-hidden="true">
      {/* Soft ambient radial blue glow */}
      <div className="animate-hero-glow pointer-events-none absolute -inset-8 rounded-full bg-[#4388E8]/25 blur-3xl" />

      {/* Subtle tilted orbit ring behind workspace */}
      <div className="animate-orbit-pulse pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[470px] -translate-x-1/2 -translate-y-1/2 rounded-[100%] border border-[#4388E8]/35" />

      {/* Main 3D tilted Creator Studio Card */}
      <div
        className="relative rounded-3xl border border-white/15 bg-white/[0.97] p-5 shadow-[0_32px_80px_-20px_rgba(4,16,43,0.65)]"
        style={{ transform: 'rotateY(-6deg) rotateX(4deg)' }}
      >
        {/* Top studio chrome */}
        <div className="mb-4 flex items-center justify-between border-b border-[#071B46]/8 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5222D]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5A623]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#4388E8]" />
          </div>
          <span className="text-xs font-medium text-[#071B46]/55">Thumbnail Preview Studio</span>
          <span className="font-mono text-[11px] font-medium text-[#4388E8] tabular-nums">1280×720</span>
        </div>

        {/* Simulated 16:9 thumbnail preview */}
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-[#071B46] via-[#133A8A] to-[#4388E8] p-5">
          <div className="absolute -right-6 -top-8 h-36 w-36 rounded-full bg-[#F5222D]/35 blur-2xl" />
          <div className="relative flex h-full items-center justify-between gap-4">
            <div className="max-w-[58%]">
              <p className="text-[11px] font-semibold tracking-wider text-white/75">DESKTOP FEED</p>
              <p className="mt-1 font-display text-xl font-extrabold leading-tight text-white sm:text-2xl">
                DESIGN CLEAN THUMBNAILS
              </p>
              <p className="mt-2 text-xs text-white/80">16:9 · Sharp contrast</p>
            </div>
            <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#F5222D] shadow-[0_14px_28px_rgba(245,34,45,0.45)]">
              <Play className="ml-1 h-9 w-9 fill-white text-white" />
            </div>
          </div>
          <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/80 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white tabular-nums">
            10:24
          </span>
        </div>

        {/* Simulated YouTube video title line */}
        <div className="mt-4 flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#071B46] text-xs font-bold text-white">
            CC
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-bold text-[#071B46]">
              How to Improve Thumbnail Clarity for Small Mobile Feeds
            </p>
            <p className="mt-0.5 text-xs text-[#071B46]/60">Creator Channel · Desktop & Mobile Preview</p>
          </div>
        </div>

        {/* Real metric bar mockup */}
        <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-[#071B46]/8 pt-3.5 text-center">
          <div className="rounded-xl bg-[#F5F7FC] px-2 py-2">
            <p className="font-mono text-xs font-semibold text-[#071B46] tabular-nums">16:9</p>
            <p className="text-[11px] text-[#071B46]/55">Aspect</p>
          </div>
          <div className="rounded-xl bg-[#F5F7FC] px-2 py-2">
            <p className="font-mono text-xs font-semibold text-[#071B46] tabular-nums">55 / 100</p>
            <p className="text-[11px] text-[#071B46]/55">Title chars</p>
          </div>
          <div className="rounded-xl bg-[#F5F7FC] px-2 py-2">
            <p className="font-mono text-xs font-semibold text-[#071B46] tabular-nums">482 KB</p>
            <p className="text-[11px] text-[#071B46]/55">Under 2 MB</p>
          </div>
        </div>
      </div>

      {/* Floating 3D YouTube Play Block (Top-Left) */}
      <div className="animate-float-slow absolute -left-5 -top-6 hidden sm:flex h-16 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF4D55] to-[#D61420] shadow-[0_18px_36px_-8px_rgba(245,34,45,0.65)] ring-1 ring-white/25" style={{ transform: 'rotate(-10deg)' }}>
        <Play className="ml-0.5 h-7 w-7 fill-white text-white" />
      </div>

      {/* Floating 3D Spec Card (Bottom-Left) */}
      <div className="animate-float-delayed absolute -bottom-5 -left-6 hidden sm:flex items-center gap-3 rounded-2xl border border-white/20 bg-white px-4 py-3 shadow-[0_18px_40px_-12px_rgba(4,16,43,0.45)]">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF3FE] text-[#4388E8]">
          <Maximize2 className="h-5 w-5" />
        </div>
        <div>
          <p className="font-display text-xs font-bold text-[#071B46]">Size Verified</p>
          <p className="text-[11px] text-[#071B46]/60 tabular-nums">1280 × 720 px</p>
        </div>
      </div>

      {/* Floating 3D Readability Card (Top-Right) */}
      <div className="animate-float-gentle absolute -right-5 top-10 hidden sm:flex items-center gap-2.5 rounded-2xl border border-white/20 bg-[#071B46] px-3.5 py-2.5 text-white shadow-[0_18px_40px_-12px_rgba(4,16,43,0.6)]">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4388E8]">
          <Eye className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-[11px] font-semibold">168 px test</p>
          <p className="text-[10px] text-white/70">Grayscale & blur</p>
        </div>
      </div>

      {/* Floating 3D Title Check Card (Bottom-Right) */}
      <div className="animate-float-slow absolute -bottom-6 right-4 hidden sm:flex items-center gap-2.5 rounded-2xl border border-white/25 bg-white px-3.5 py-2.5 shadow-[0_18px_40px_-12px_rgba(4,16,43,0.42)]">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEECEC] text-[#F5222D]">
          <Type className="h-4 w-4" />
        </div>
        <div>
          <p className="font-display text-[11px] font-bold text-[#071B46]">Mobile Fit</p>
          <p className="flex items-center gap-1 text-[10px] text-[#071B46]/65">
            <CheckCircle2 className="h-3 w-3 text-[#4388E8]" /> Key words first
          </p>
        </div>
      </div>

      {/* Floating mini Compare badge */}
      <div className="animate-float-delayed absolute -right-4 bottom-24 hidden lg:flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#62A4FF] to-[#2866CF] text-white shadow-[0_14px_26px_-6px_rgba(67,136,232,0.65)] ring-1 ring-white/25">
        <Layers className="h-5 w-5" />
      </div>
    </div>
  );
}

export function BlogCoverArt3D({
  symbol,
  accent,
}: {
  symbol: 'dimensions' | 'title' | 'compare' | 'readability';
  accent: 'blue' | 'red' | 'navy' | 'teal';
}) {
  const bgMap = {
    blue: 'from-[#071B46] via-[#133A8A] to-[#4388E8]',
    red: 'from-[#7A0C15] via-[#C81824] to-[#F5222D]',
    navy: 'from-[#04102B] via-[#071B46] to-[#1D3E85]',
    teal: 'from-[#071B46] via-[#0E3F6E] to-[#3B82C4]',
  };

  return (
    <div
      className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-br ${bgMap[accent]} p-6`}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
      <div className="relative flex h-24 w-36 items-center justify-center rounded-2xl border border-white/20 bg-white/95 shadow-[0_20px_44px_-14px_rgba(4,16,43,0.45)] transition-transform duration-300 group-hover:-translate-y-1">
        {symbol === 'dimensions' && (
          <div className="text-center">
            <p className="font-mono text-lg font-bold text-[#071B46] tabular-nums">1280×720</p>
            <p className="mt-1 text-[11px] font-medium text-[#4388E8]">16:9 · Under 2 MB</p>
          </div>
        )}
        {symbol === 'title' && (
          <div className="w-full px-4">
            <div className="h-2.5 w-3/4 rounded-full bg-[#071B46]" />
            <div className="mt-2 h-2.5 w-1/2 rounded-full bg-[#F5222D]" />
            <p className="mt-3 font-mono text-[11px] font-semibold text-[#071B46]/60 tabular-nums">55 / 100 chars</p>
          </div>
        )}
        {symbol === 'compare' && (
          <div className="flex items-center gap-2">
            <div className="h-12 w-11 rounded-lg bg-[#071B46]" />
            <div className="h-12 w-11 rounded-lg bg-[#4388E8]" />
            <div className="h-12 w-11 rounded-lg bg-[#F5222D]" />
          </div>
        )}
        {symbol === 'readability' && (
          <div className="flex flex-col items-center gap-1.5">
            <Eye className="h-8 w-8 text-[#071B46]" />
            <p className="font-mono text-[11px] font-semibold text-[#4388E8] tabular-nums">320 · 168 · 120 px</p>
          </div>
        )}
      </div>
    </div>
  );
}
