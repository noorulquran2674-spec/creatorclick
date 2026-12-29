import { useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';
import {
  YOUTUBE_TITLE_LIMIT,
  analyzeTitle,
} from '../utils/titleAnalysis';

const INITIAL_TITLES = [
  'YouTube Thumbnail Size Guide (1280×720 & 2 MB Limit)',
  'Complete Thumbnail Dimensions, Safe Zones, and Export Settings Explained for New Creators',
  '16:9 Thumbnail Specs Explained',
];

export function TitleComparison() {
  const [titles, setTitles] = useState<string[]>(INITIAL_TITLES);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const analyses = titles.map((t) => analyzeTitle(t));
  const hasAnyText = titles.some((t) => t.trim().length > 0);

  const updateTitle = (index: number, value: string) => {
    setTitles((prev) => prev.map((t, i) => (i === index ? value : t)));
  };

  const handleCopy = async (index: number) => {
    const clean = titles[index].trim();
    if (!clean) return;
    try {
      await navigator.clipboard.writeText(clean);
      setCopiedIdx(index);
      setTimeout(() => setCopiedIdx(null), 1600);
    } catch {
      // Clipboard blocked gracefully
    }
  };

  const handleClearAll = () => {
    setTitles(['', '', '']);
    setCopiedIdx(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#071B46]/10 bg-white px-5 py-3.5">
        <p className="text-sm font-medium text-[#071B46]/75">
          Compare up to three working titles side by side across character count and mobile fit.
        </p>
        <button
          type="button"
          onClick={handleClearAll}
          disabled={!hasAnyText}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#F5222D]/20 bg-[#F5222D]/6 px-4 text-xs font-semibold text-[#B8111B] transition-colors hover:bg-[#F5222D]/12 disabled:opacity-45"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Clear All Fields
        </button>
      </div>

      {/* 3 Title Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {titles.map((value, idx) => {
          const analysis = analyses[idx];
          const pct = Math.min(100, Math.round((analysis.charCount / YOUTUBE_TITLE_LIMIT) * 100));
          const barColor = analysis.isOverLimit
            ? 'bg-[#F5222D]'
            : analysis.exceedsDesktopSafe
              ? 'bg-[#D97706]'
              : 'bg-[#4388E8]';
          const label = `Title ${String.fromCharCode(65 + idx)}`;

          return (
            <div key={label} className="flex flex-col rounded-2xl border border-[#071B46]/10 bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`compare-title-${idx}`}
                  className="font-display text-sm font-bold text-[#071B46]"
                >
                  {label}
                </label>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    analysis.isOverLimit ? 'text-[#B8111B]' : 'text-[#071B46]/65'
                  }`}
                >
                  {analysis.charCount} / {YOUTUBE_TITLE_LIMIT}
                </span>
              </div>

              <textarea
                id={`compare-title-${idx}`}
                rows={3}
                value={value}
                onChange={(e) => updateTitle(idx, e.target.value)}
                placeholder={`Enter ${label.toLowerCase()} draft...`}
                className="mt-2.5 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3.5 py-2.5 text-sm text-[#071B46] placeholder:text-[#071B46]/40 focus:border-[#4388E8] focus:bg-white focus:outline-none"
              />

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#071B46]/10">
                <div
                  className={`h-full rounded-full transition-all duration-150 ${barColor}`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-[#071B46]/65">
                <span className="font-medium">{analysis.lengthLabel}</span>
                <span className="font-mono tabular-nums">{analysis.wordCount} words</span>
              </div>

              {analysis.trimmed && (
                <div className="mt-3 rounded-xl bg-[#F5F7FC] p-3 text-xs">
                  <p className="font-semibold text-[#071B46]/55">Mobile preview (~55 chars)</p>
                  <p className="mt-1 font-medium text-[#071B46]">{analysis.mobilePreview}</p>
                </div>
              )}

              {analysis.suggestions.length > 0 && (
                <p className="mt-3 flex-1 text-xs leading-relaxed text-[#071B46]/70">
                  {analysis.suggestions[0].detail}
                </p>
              )}

              <div className="mt-4 flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleCopy(idx)}
                  disabled={!analysis.trimmed}
                  className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#071B46] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#102B66] disabled:opacity-45"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7FB4FF]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => updateTitle(idx, '')}
                  disabled={!value}
                  aria-label={`Clear ${label}`}
                  className="inline-flex min-h-[38px] w-10 items-center justify-center rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] text-[#071B46]/70 transition-colors hover:border-[#F5222D]/30 hover:text-[#B8111B] disabled:opacity-45"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Aligned Comparison Table */}
      <div className="rounded-2xl border border-[#071B46]/10 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#071B46]">
          Length & Visibility Summary
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#071B46]/12 text-xs font-semibold text-[#071B46]/60">
                <th className="py-3 pr-4">Draft</th>
                <th className="py-3 pr-4 text-right">Characters</th>
                <th className="py-3 pr-4 text-right">Remaining</th>
                <th className="py-3 pr-4 text-right">Words</th>
                <th className="py-3">Mobile Fit (~55 chars)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#071B46]/8">
              {analyses.map((a, idx) => (
                <tr key={idx}>
                  <td className="py-3 pr-4 font-semibold text-[#071B46]">
                    Title {String.fromCharCode(65 + idx)}
                  </td>
                  <td className="py-3 pr-4 text-right font-mono text-xs font-semibold text-[#071B46] tabular-nums">
                    {a.charCount}
                  </td>
                  <td
                    className={`py-3 pr-4 text-right font-mono text-xs font-semibold tabular-nums ${
                      a.remaining < 0 ? 'text-[#B8111B]' : 'text-[#071B46]/75'
                    }`}
                  >
                    {a.remaining}
                  </td>
                  <td className="py-3 pr-4 text-right font-mono text-xs text-[#071B46]/75 tabular-nums">
                    {a.wordCount}
                  </td>
                  <td className="py-3 text-xs font-medium text-[#071B46]/75">
                    {a.charCount === 0
                      ? '—'
                      : a.exceedsMobileSafe
                        ? 'May truncate on mobile'
                        : 'Fits cleanly'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
