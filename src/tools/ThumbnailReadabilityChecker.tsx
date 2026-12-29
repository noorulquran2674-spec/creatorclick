import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Info,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { ImageDropzone } from '../components/ImageDropzone';
import {
  ImageMetadata,
  ReadabilityMetrics,
  analyzeThumbnailReadability,
  createSampleThumbnailFile,
  formatBytes,
  loadImageMetadata,
} from '../utils/imageAnalysis';

export function ThumbnailReadabilityChecker() {
  const [image, setImage] = useState<ImageMetadata | null>(null);
  const [metrics, setMetrics] = useState<ReadabilityMetrics | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [grayscale, setGrayscale] = useState(false);
  const [blurTest, setBlurTest] = useState(false);
  const replaceRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (image?.url) URL.revokeObjectURL(image.url);
    };
  }, [image?.url]);

  const handleFile = async (file: File) => {
    setError(null);
    setMetrics(null);
    setIsAnalyzing(true);
    try {
      const meta = await loadImageMetadata(file);
      setImage((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return meta;
      });
      const result = await analyzeThumbnailReadability(meta.url);
      setMetrics(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to inspect this image.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLoadSample = async () => {
    try {
      const sample = await createSampleThumbnailFile('B');
      await handleFile(sample);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create sample image.');
    }
  };

  const handleRemove = () => {
    if (image?.url) URL.revokeObjectURL(image.url);
    setImage(null);
    setMetrics(null);
    setError(null);
    setGrayscale(false);
    setBlurTest(false);
  };

  const filterStyle = `${grayscale ? 'grayscale(1)' : ''} ${blurTest ? 'blur(2.5px)' : ''}`.trim() || 'none';

  return (
    <div className="space-y-6">
      {!image ? (
        <ImageDropzone
          id="readability-upload"
          title="Upload a thumbnail to test readability"
          subtitle="Displays 320px, 168px, and 120px sizes with grayscale, blur, and local contrast sampling — never sent to a server."
          onFileSelected={handleFile}
          onLoadSample={handleLoadSample}
          errorMessage={error}
        />
      ) : (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#071B46]/10 bg-white p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setGrayscale((prev) => !prev)}
                aria-pressed={grayscale}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                  grayscale
                    ? 'border-[#071B46] bg-[#071B46] text-white'
                    : 'border-[#071B46]/15 bg-[#F5F7FC] text-[#071B46] hover:border-[#4388E8]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Grayscale Check
              </button>
              <button
                type="button"
                onClick={() => setBlurTest((prev) => !prev)}
                aria-pressed={blurTest}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                  blurTest
                    ? 'border-[#4388E8] bg-[#4388E8] text-white'
                    : 'border-[#071B46]/15 bg-[#F5F7FC] text-[#071B46] hover:border-[#4388E8]'
                }`}
              >
                Distance Blur
              </button>
            </div>

            <div className="flex items-center gap-2">
              <input
                ref={replaceRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => replaceRef.current?.click()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3.5 text-xs font-semibold text-[#071B46] hover:border-[#4388E8] hover:text-[#4388E8]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Replace
              </button>
              <button
                type="button"
                onClick={handleRemove}
                aria-label="Remove image"
                className="inline-flex min-h-[38px] w-10 items-center justify-center rounded-xl border border-[#F5222D]/20 bg-[#F5222D]/6 text-[#B8111B] hover:bg-[#F5222D]/12"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Multi-size visual previews */}
            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-2xl border border-[#071B46]/10 bg-white p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-[#071B46]">Original View</p>
                  <p className="font-mono text-xs text-[#071B46]/60 tabular-nums">
                    {image.width}×{image.height} px · {formatBytes(image.sizeBytes)}
                  </p>
                </div>
                <div className="aspect-video w-full overflow-hidden rounded-xl bg-black/10">
                  <img
                    src={image.url}
                    alt={`Readability check of ${image.name}`}
                    style={{ filter: filterStyle }}
                    className="h-full w-full object-cover transition-[filter] duration-200"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#071B46]/10 bg-white p-5">
                <h2 className="font-display text-sm font-bold text-[#071B46]">
                  Reduced-Size Feed Previews
                </h2>
                <p className="mt-1 text-xs text-[#071B46]/65">
                  Check whether your main subject and text stay readable across typical YouTube display widths.
                </p>

                <div className="mt-5 flex flex-wrap items-end gap-6">
                  <div>
                    <p className="mb-2 font-mono text-[11px] font-medium text-[#071B46]/60 tabular-nums">
                      320 × 180 px (Home)
                    </p>
                    <div className="h-[180px] w-full max-w-[320px] overflow-hidden rounded-lg bg-black/10 sm:w-[320px]">
                      <img
                        src={image.url}
                        alt="320 pixel thumbnail preview"
                        style={{ filter: filterStyle }}
                        className="h-full w-full object-cover transition-[filter] duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-mono text-[11px] font-medium text-[#071B46]/60 tabular-nums">
                      168 × 94 px (Sidebar)
                    </p>
                    <div className="h-[94px] w-[168px] overflow-hidden rounded-lg bg-black/10">
                      <img
                        src={image.url}
                        alt="168 pixel thumbnail preview"
                        style={{ filter: filterStyle }}
                        className="h-full w-full object-cover transition-[filter] duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-mono text-[11px] font-medium text-[#071B46]/60 tabular-nums">
                      120 × 68 px (Compact)
                    </p>
                    <div className="h-[68px] w-[120px] overflow-hidden rounded-md bg-black/10">
                      <img
                        src={image.url}
                        alt="120 pixel thumbnail preview"
                        style={{ filter: filterStyle }}
                        className="h-full w-full object-cover transition-[filter] duration-200"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contrast & Guidance Column */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-[#071B46]/10 bg-white p-5">
                <h2 className="font-display text-lg font-bold text-[#071B46]">
                  Contrast & Visibility Guidance
                </h2>
                <p className="mt-1 text-xs text-[#071B46]/65">
                  Computed locally by sampling pixel brightness values.
                </p>

                {isAnalyzing && (
                  <p className="mt-5 text-sm text-[#071B46]/65">Analyzing brightness distribution locally…</p>
                )}

                {metrics && !isAnalyzing && (
                  <div className="mt-5 space-y-5">
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="rounded-xl bg-[#F5F7FC] px-2 py-3">
                        <p className="font-mono text-base font-bold text-[#071B46] tabular-nums">
                          {metrics.avgLuminance}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#071B46]/60">Avg Brightness</p>
                      </div>
                      <div className="rounded-xl bg-[#F5F7FC] px-2 py-3">
                        <p className="font-mono text-base font-bold text-[#071B46] tabular-nums">
                          {metrics.rmsContrast}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#071B46]/60">Contrast Spread</p>
                      </div>
                      <div className="rounded-xl bg-[#F5F7FC] px-2 py-3">
                        <p className="font-mono text-base font-bold text-[#071B46] tabular-nums">
                          {metrics.dynamicRange}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#071B46]/60">Tonal Range</p>
                      </div>
                    </div>

                    {/* Tonal distribution stacked bar */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-xs text-[#071B46]/65">
                        <span>Tonal distribution</span>
                        <span className="font-mono tabular-nums">
                          {metrics.darkPercent}% dark · {metrics.midPercent}% mid · {metrics.brightPercent}% bright
                        </span>
                      </div>
                      <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#071B46]/10">
                        <div className="bg-[#071B46]" style={{ width: `${metrics.darkPercent}%` }} />
                        <div className="bg-[#4388E8]" style={{ width: `${metrics.midPercent}%` }} />
                        <div className="bg-[#DCE8FC]" style={{ width: `${metrics.brightPercent}%` }} />
                      </div>
                    </div>

                    {/* Guidance list */}
                    <ul className="divide-y divide-[#071B46]/8">
                      {metrics.guidance.map((note) => (
                        <li key={note.title} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                          {note.level === 'good' ? (
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F6E3C]" aria-hidden="true" />
                          ) : (
                            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
                          )}
                          <div>
                            <p className="text-sm font-semibold text-[#071B46]">{note.title}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#071B46]/70">
                              {note.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#4388E8]/20 bg-[#EBF3FE] px-4 py-3.5 text-xs leading-relaxed text-[#071B46]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4388E8]" aria-hidden="true" />
                <span>
                  Contrast values describe overall brightness spread only. Always trust your own eyes on the 168px and 120px previews—CreatorClick does not measure viewer engagement or guarantee clicks.
                </span>
              </div>

              {error && (
                <p role="alert" className="rounded-xl border border-[#F5222D]/25 bg-[#F5222D]/8 px-4 py-2.5 text-sm font-medium text-[#B8111B]">
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
