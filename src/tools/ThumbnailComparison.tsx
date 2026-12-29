import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Info, LayoutGrid, List, RefreshCw, Sparkles, Trash2 } from 'lucide-react';
import { ImageDropzone } from '../components/ImageDropzone';
import {
  ImageMetadata,
  createSampleThumbnailFile,
  formatBytes,
  loadImageMetadata,
} from '../utils/imageAnalysis';

const SLOT_LABELS = ['Option A', 'Option B', 'Option C'] as const;

export function ThumbnailComparison() {
  const [slots, setSlots] = useState<(ImageMetadata | null)[]>([null, null, null]);
  const [errors, setErrors] = useState<(string | null)[]>([null, null, null]);
  const [viewMode, setViewMode] = useState<'large' | 'feed'>('large');
  const slotsRef = useRef(slots);
  slotsRef.current = slots;

  useEffect(() => {
    return () => {
      slotsRef.current.forEach((item) => {
        if (item?.url) URL.revokeObjectURL(item.url);
      });
    };
  }, []);

  const handleFileForSlot = async (index: number, file: File) => {
    setErrors((prev) => prev.map((e, i) => (i === index ? null : e)));
    try {
      const meta = await loadImageMetadata(file);
      setSlots((prev) => {
        const next = [...prev];
        if (next[index]?.url) URL.revokeObjectURL(next[index]!.url);
        next[index] = meta;
        return next;
      });
    } catch (err) {
      setErrors((prev) =>
        prev.map((e, i) => (i === index ? (err instanceof Error ? err.message : 'Invalid image file.') : e)),
      );
    }
  };

  const handleRemoveSlot = (index: number) => {
    setSlots((prev) => {
      const next = [...prev];
      if (next[index]?.url) URL.revokeObjectURL(next[index]!.url);
      next[index] = null;
      return next;
    });
    setErrors((prev) => prev.map((e, i) => (i === index ? null : e)));
  };

  const handleClearAll = () => {
    slots.forEach((s) => {
      if (s?.url) URL.revokeObjectURL(s.url);
    });
    setSlots([null, null, null]);
    setErrors([null, null, null]);
  };

  const handleLoadSamples = async () => {
    const variants: ('A' | 'B' | 'C')[] = ['A', 'B', 'C'];
    const files = await Promise.all(variants.map((v) => createSampleThumbnailFile(v)));
    for (let i = 0; i < files.length; i++) {
      await handleFileForSlot(i, files[i]);
    }
  };

  const loadedCount = slots.filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#071B46]/10 bg-white p-3.5">
        <div role="group" aria-label="Comparison preview size" className="inline-flex items-center gap-1 rounded-xl bg-[#F5F7FC] p-1">
          <button
            type="button"
            onClick={() => setViewMode('large')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              viewMode === 'large' ? 'bg-[#071B46] text-white' : 'text-[#071B46]/70 hover:text-[#071B46]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            Side-by-Side
          </button>
          <button
            type="button"
            onClick={() => setViewMode('feed')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              viewMode === 'feed' ? 'bg-[#071B46] text-white' : 'text-[#071B46]/70 hover:text-[#071B46]'
            }`}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            Feed Scale (168 px)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {loadedCount === 0 && (
            <button
              type="button"
              onClick={handleLoadSamples}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3.5 text-xs font-semibold text-[#071B46] transition-colors hover:border-[#4388E8] hover:text-[#4388E8]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F5222D]" aria-hidden="true" />
              Load 3 Sample Drafts
            </button>
          )}
          {loadedCount > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#F5222D]/20 bg-[#F5222D]/6 px-3.5 text-xs font-semibold text-[#B8111B] transition-colors hover:bg-[#F5222D]/12"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* 3 Upload / Preview Slots */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {slots.map((item, idx) => (
          <SlotCard
            key={SLOT_LABELS[idx]}
            label={SLOT_LABELS[idx]}
            item={item}
            error={errors[idx]}
            viewMode={viewMode}
            onSelectFile={(file) => handleFileForSlot(idx, file)}
            onRemove={() => handleRemoveSlot(idx)}
          />
        ))}
      </div>

      {/* Honest Reminder Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#4388E8]/20 bg-[#EBF3FE] px-5 py-4 text-sm text-[#071B46]">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#4388E8]" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Objective comparison only:</strong> This tool compares pixel dimensions, aspect ratios, file formats, file sizes, and visual clarity at browse scale. It does not predict YouTube CTR or viewer engagement.
        </p>
      </div>

      {/* Spec Comparison Table */}
      {loadedCount > 0 && (
        <div className="rounded-2xl border border-[#071B46]/10 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#071B46]">
            Side-by-Side Technical Specs
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#071B46]/12 text-xs font-semibold text-[#071B46]/60">
                  <th className="py-3 pr-4">Specification</th>
                  {SLOT_LABELS.map((label) => (
                    <th key={label} className="py-3 pr-4">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#071B46]/8">
                <tr>
                  <td className="py-3 pr-4 font-medium text-[#071B46]/70">Dimensions</td>
                  {slots.map((s, i) => (
                    <td key={i} className="py-3 pr-4 font-mono text-xs font-semibold text-[#071B46] tabular-nums">
                      {s ? `${s.width} × ${s.height} px` : '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-[#071B46]/70">Aspect Ratio</td>
                  {slots.map((s, i) => (
                    <td key={i} className="py-3 pr-4 font-mono text-xs font-semibold text-[#071B46] tabular-nums">
                      {s ? (
                        <span className={s.is16By9 ? 'text-[#071B46]' : 'text-[#B8111B]'}>
                          {s.aspectRatioLabel}
                          {s.is16By9 ? ' (match)' : ' (check crop)'}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-[#071B46]/70">File Size</td>
                  {slots.map((s, i) => (
                    <td key={i} className="py-3 pr-4 font-mono text-xs font-semibold tabular-nums">
                      {s ? (
                        <span className={s.isUnder2Mb ? 'text-[#071B46]' : 'text-[#B8111B]'}>
                          {formatBytes(s.sizeBytes)}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-[#071B46]/70">Format</td>
                  {slots.map((s, i) => (
                    <td key={i} className="py-3 pr-4 text-xs font-semibold text-[#071B46]">
                      {s ? s.formatLabel : '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-[#071B46]/70">Under 2 MB Limit</td>
                  {slots.map((s, i) => (
                    <td key={i} className="py-3 pr-4 text-xs font-semibold">
                      {s ? (
                        s.isUnder2Mb ? (
                          <span className="inline-flex items-center gap-1 text-[#0F6E3C]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Yes
                          </span>
                        ) : (
                          <span className="text-[#B8111B]">No — compress file</span>
                        )
                      ) : (
                        '—'
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function SlotCard({
  label,
  item,
  error,
  viewMode,
  onSelectFile,
  onRemove,
}: {
  label: string;
  item: ImageMetadata | null;
  error: string | null;
  viewMode: 'large' | 'feed';
  onSelectFile: (file: File) => void;
  onRemove: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col rounded-2xl border border-[#071B46]/10 bg-white p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-display text-sm font-bold text-[#071B46]">{label}</span>
        {item && (
          <span className="font-mono text-[11px] font-medium text-[#4388E8] tabular-nums">
            {item.width}×{item.height}
          </span>
        )}
      </div>

      {!item ? (
        <ImageDropzone
          compact
          title={`Upload ${label}`}
          subtitle="JPG, PNG, or WebP"
          onFileSelected={onSelectFile}
          errorMessage={error}
        />
      ) : (
        <div className="flex flex-1 flex-col">
          <div className="flex min-h-[160px] items-center justify-center rounded-xl bg-[#F5F7FC] p-3">
            <div
              className={`relative overflow-hidden rounded-lg bg-black/10 shadow-sm ${
                viewMode === 'feed' ? 'w-[168px]' : 'w-full'
              } aspect-video`}
            >
              <img
                src={item.url}
                alt={`${label}: ${item.name}`}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 font-mono text-[10px] font-semibold text-white tabular-nums">
                08:15
              </span>
            </div>
          </div>

          <div className="mt-3 space-y-1 text-xs text-[#071B46]/70">
            <p className="truncate font-semibold text-[#071B46]">{item.name}</p>
            <p className="font-mono tabular-nums">
              {item.formatLabel} · {formatBytes(item.sizeBytes)} · {item.aspectRatioLabel}
            </p>
          </div>

          <div className="mt-4 flex gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onSelectFile(f);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] text-xs font-semibold text-[#071B46] transition-colors hover:border-[#4388E8] hover:text-[#4388E8]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Replace
            </button>
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${label}`}
              className="inline-flex min-h-[38px] w-10 items-center justify-center rounded-xl border border-[#F5222D]/20 bg-[#F5222D]/6 text-[#B8111B] transition-colors hover:bg-[#F5222D]/12"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {error && (
            <p role="alert" className="mt-2.5 text-xs font-medium text-[#B8111B]">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
