import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Moon,
  Sun,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  DESKTOP_SAFE_CHARS,
  MOBILE_SAFE_CHARS,
  YOUTUBE_TITLE_LIMIT,
  analyzeTitle,
} from '../utils/titleAnalysis';

export function YouTubeTitleChecker() {
  const [title, setTitle] = useState('How to Check Your YouTube Thumbnail Size Before Uploading');
  const [copied, setCopied] = useState(false);
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');

  const analysis = analyzeTitle(title);
  const meterPercent = Math.min(100, Math.round((analysis.charCount / YOUTUBE_TITLE_LIMIT) * 100));

  const barColor = analysis.isOverLimit
    ? 'bg-[#F5222D]'
    : analysis.exceedsDesktopSafe
      ? 'bg-[#D97706]'
      : 'bg-[#4388E8]';

  const handleCopy = async () => {
    if (!analysis.trimmed) return;
    try {
      await navigator.clipboard.writeText(analysis.trimmed);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored gracefully if clipboard permissions are blocked
    }
  };

  const isDark = previewTheme === 'dark';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Editor Column */}
      <div className="space-y-5 lg:col-span-7">
        <div className="rounded-2xl border border-[#071B46]/10 bg-white p-6">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="yt-title-input" className="font-display text-base font-bold text-[#071B46]">
              Enter your YouTube video title
            </label>
            <span className="font-mono text-xs font-semibold text-[#071B46]/65 tabular-nums">
              {analysis.wordCount} {analysis.wordCount === 1 ? 'word' : 'words'}
            </span>
          </div>

          <textarea
            id="yt-title-input"
            rows={3}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Type or paste your video title here..."
            className="mt-3 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-4 py-3 text-base text-[#071B46] placeholder:text-[#071B46]/40 focus:border-[#4388E8] focus:bg-white focus:outline-none"
          />

          {/* Progress bar toward 100 char limit */}
          <div className="mt-4">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#071B46]/10">
              <div
                className={`h-full rounded-full transition-all duration-150 ${barColor}`}
                style={{ width: `${meterPercent}%` }}
              />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className={`font-semibold ${analysis.isOverLimit ? 'text-[#B8111B]' : 'text-[#071B46]'}`}>
                {analysis.lengthLabel}
              </span>
              <div className="flex items-center gap-4 font-mono tabular-nums text-[#071B46]/70">
                <span>
                  <strong className="text-[#071B46]">{analysis.charCount}</strong> / {YOUTUBE_TITLE_LIMIT} chars
                </span>
                <span className={analysis.remaining < 0 ? 'font-bold text-[#B8111B]' : ''}>
                  {analysis.remaining >= 0
                    ? `${analysis.remaining} remaining`
                    : `${Math.abs(analysis.remaining)} over limit`}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!analysis.trimmed}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#071B46] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#102B66] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#7FB4FF]" aria-hidden="true" />
                  Copied Title
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Title
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setTitle('')}
              disabled={!title}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-4 py-2 text-sm font-semibold text-[#071B46] transition-colors hover:border-[#F5222D]/35 hover:text-[#B8111B] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Clear
            </button>
          </div>
        </div>

        {/* Feed Truncation Previews */}
        <div
          className={`rounded-2xl border p-6 transition-colors ${
            isDark
              ? 'border-[#2B2B2B] bg-[#0F0F0F] text-[#F1F1F1]'
              : 'border-[#071B46]/10 bg-white text-[#0F0F0F]'
          }`}
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold">Feed Length Previews</h2>
            <button
              type="button"
              onClick={() => setPreviewTheme((p) => (p === 'light' ? 'dark' : 'light'))}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                isDark
                  ? 'border-white/15 bg-white/10 text-white hover:bg-white/15'
                  : 'border-[#071B46]/12 bg-[#F5F7FC] text-[#071B46] hover:border-[#4388E8]'
              }`}
            >
              {isDark ? <Sun className="h-3.5 w-3.5 text-[#F5A623]" /> : <Moon className="h-3.5 w-3.5" />}
              {isDark ? 'Light' : 'Dark'}
            </button>
          </div>

          <div className="space-y-4">
            <div className={`rounded-xl border p-4 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-[#071B46]/8 bg-[#F5F7FC]'}`}>
              <p className={`text-xs font-medium ${isDark ? 'text-white/55' : 'text-[#071B46]/55'}`}>
                Desktop browse preview (approx. {DESKTOP_SAFE_CHARS} chars shown)
              </p>
              <p className="mt-1.5 text-[16px] font-semibold leading-snug">
                {analysis.desktopPreview || 'Your video title preview will appear here.'}
              </p>
            </div>

            <div className={`rounded-xl border p-4 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-[#071B46]/8 bg-[#F5F7FC]'}`}>
              <p className={`text-xs font-medium ${isDark ? 'text-white/55' : 'text-[#071B46]/55'}`}>
                Mobile feed preview (approx. {MOBILE_SAFE_CHARS} chars shown)
              </p>
              <p className="mt-1.5 max-w-[330px] text-[14px] font-semibold leading-snug">
                {analysis.mobilePreview || 'Your mobile title preview will appear here.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Readability Suggestions Column */}
      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-2xl border border-[#071B46]/10 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#071B46]">
            Readability Notes
          </h2>
          <p className="mt-1 text-xs text-[#071B46]/65">
            Rule-based formatting and clarity checks (not AI or CTR scoring).
          </p>

          {analysis.suggestions.length === 0 ? (
            <p className="mt-5 rounded-xl bg-[#F5F7FC] p-4 text-sm text-[#071B46]/60">
              Start typing a video title to see length and readability guidance.
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-[#071B46]/8">
              {analysis.suggestions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                  {item.level === 'good' && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F6E3C]" aria-hidden="true" />
                  )}
                  {item.level === 'caution' && (
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
                  )}
                  {item.level === 'issue' && (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B8111B]" aria-hidden="true" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#071B46]">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#071B46]/70">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-[#071B46]/10 bg-white p-5">
          <h3 className="font-display text-sm font-bold text-[#071B46]">Reference Thresholds</h3>
          <dl className="mt-3 space-y-2 text-xs">
            <div className="flex items-center justify-between border-b border-[#071B46]/6 pb-2">
              <dt className="text-[#071B46]/70">Mobile visible range</dt>
              <dd className="font-mono font-semibold text-[#071B46] tabular-nums">~50–60 chars</dd>
            </div>
            <div className="flex items-center justify-between border-b border-[#071B46]/6 pb-2">
              <dt className="text-[#071B46]/70">Desktop browse range</dt>
              <dd className="font-mono font-semibold text-[#071B46] tabular-nums">~65–70 chars</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#071B46]/70">YouTube hard limit</dt>
              <dd className="font-mono font-semibold text-[#071B46] tabular-nums">100 chars</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
