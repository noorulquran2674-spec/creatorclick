import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  RefreshCw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { ImageDropzone } from '../components/ImageDropzone';
import {
  ImageMetadata,
  MAX_RECOMMENDED_BYTES,
  createSampleThumbnailFile,
  formatBytes,
  loadImageMetadata,
} from '../utils/imageAnalysis';

export function ThumbnailSizeChecker() {
  const [image, setImage] = useState<ImageMetadata | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSafeZone, setShowSafeZone] = useState(true);
  const replaceRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (image?.url) URL.revokeObjectURL(image.url);
    };
  }, [image?.url]);

  const handleFile = async (file: File) => {
    setError(null);
    try {
      const meta = await loadImageMetadata(file);
      setImage((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return meta;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read this image file.');
    }
  };

  const handleLoadSample = async () => {
    try {
      const sample = await createSampleThumbnailFile('C');
      await handleFile(sample);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create sample image.');
    }
  };

  const handleRemove = () => {
    if (image?.url) URL.revokeObjectURL(image.url);
    setImage(null);
    setError(null);
  };

  const checks = image
    ? [
        {
          label: 'Minimum width (640 px)',
          status: image.meetsMinimumWidth ? 'pass' : 'fail',
          detail: image.meetsMinimumWidth
            ? `Your image is ${image.width} px wide, which meets YouTube’s 640 px minimum.`
            : `Your image is ${image.width} px wide, below YouTube’s 640 px minimum.`,
        },
        {
          label: 'Recommended resolution (1280 × 720 px)',
          status: image.meetsRecommendedResolution ? 'pass' : 'warn',
          detail: image.meetsRecommendedResolution
            ? `Detected ${image.width} × ${image.height} px — crisp on desktop, mobile, and TV displays.`
            : `Detected ${image.width} × ${image.height} px. Exporting at 1280 × 720 px gives sharper playback previews.`,
        },
        {
          label: 'Aspect ratio (16:9)',
          status: image.is16By9 ? 'pass' : 'warn',
          detail: image.is16By9
            ? `Ratio is ${image.aspectRatioLabel} (${image.aspectRatioDecimal.toFixed(2)}:1), matching YouTube’s video frame cleanly.`
            : `Ratio is ${image.aspectRatioLabel} (${image.aspectRatioDecimal.toFixed(2)}:1). Non-16:9 images may be cropped or show bars.`,
        },
        {
          label: 'File size limit (under 2 MB)',
          status: image.isUnder2Mb ? 'pass' : 'fail',
          detail: image.isUnder2Mb
            ? `File size is ${formatBytes(image.sizeBytes)} (${Math.round((image.sizeBytes / MAX_RECOMMENDED_BYTES) * 100)}% of the 2 MB limit).`
            : `File size is ${formatBytes(image.sizeBytes)}, which exceeds YouTube’s 2 MB upload ceiling. Re-export as compressed JPG or WebP.`,
        },
        {
          label: 'File format',
          status: image.isSupportedYouTubeFormat ? 'pass' : 'fail',
          detail: `${image.formatLabel} detected (${image.mimeType}). Standard JPG, PNG, and WebP files are accepted.`,
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      {!image ? (
        <ImageDropzone
          id="size-checker-upload"
          title="Upload a thumbnail to check dimensions & file size"
          subtitle="Instantly detects width, height, aspect ratio, format, and YouTube’s 2 MB limit — locally in your browser."
          onFileSelected={handleFile}
          onLoadSample={handleLoadSample}
          errorMessage={error}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Preview + Overlay */}
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-[#071B46]/10 bg-white p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="truncate font-display text-sm font-bold text-[#071B46]">{image.name}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSafeZone((prev) => !prev)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                      showSafeZone
                        ? 'border-[#F5222D]/30 bg-[#F5222D]/8 text-[#B8111B]'
                        : 'border-[#071B46]/15 bg-[#F5F7FC] text-[#071B46]'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {showSafeZone ? 'Hide Safe Zone' : 'Show Safe Zone'}
                  </button>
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
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3 text-xs font-semibold text-[#071B46] hover:border-[#4388E8] hover:text-[#4388E8]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={handleRemove}
                    aria-label="Remove image"
                    className="inline-flex min-h-[36px] w-9 items-center justify-center rounded-xl border border-[#F5222D]/20 bg-[#F5222D]/6 text-[#B8111B] hover:bg-[#F5222D]/12"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl bg-[#071B46]/6">
                <img
                  src={image.url}
                  alt={`Size check preview of ${image.name}`}
                  className="mx-auto block max-h-[420px] w-full object-contain"
                />
                {showSafeZone && (
                  <div
                    className="pointer-events-none absolute bottom-0 right-0 flex h-[22%] w-[20%] items-end justify-end rounded-tl-xl border-l-2 border-t-2 border-dashed border-[#F5222D] bg-[#F5222D]/22 p-2"
                    aria-hidden="true"
                  >
                    <span className="rounded bg-black/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                      10:24
                    </span>
                  </div>
                )}
              </div>

              {showSafeZone && (
                <p className="mt-3 text-xs text-[#071B46]/65">
                  The dashed corner marks the approximate area where YouTube places the video duration timestamp. Keep key text and faces outside this zone.
                </p>
              )}
            </div>

            {/* Key readouts */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-[#071B46]/10 bg-white p-4">
                <p className="text-xs font-medium text-[#071B46]/55">Width</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#071B46] tabular-nums">{image.width} px</p>
              </div>
              <div className="rounded-2xl border border-[#071B46]/10 bg-white p-4">
                <p className="text-xs font-medium text-[#071B46]/55">Height</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#071B46] tabular-nums">{image.height} px</p>
              </div>
              <div className="rounded-2xl border border-[#071B46]/10 bg-white p-4">
                <p className="text-xs font-medium text-[#071B46]/55">Aspect Ratio</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#071B46] tabular-nums">{image.aspectRatioLabel}</p>
              </div>
              <div className="rounded-2xl border border-[#071B46]/10 bg-white p-4">
                <p className="text-xs font-medium text-[#071B46]/55">File Size</p>
                <p className={`mt-1 font-mono text-lg font-bold tabular-nums ${image.isUnder2Mb ? 'text-[#071B46]' : 'text-[#B8111B]'}`}>
                  {formatBytes(image.sizeBytes)}
                </p>
              </div>
            </div>
          </div>

          {/* Checklist Column */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#071B46]/10 bg-white p-5">
              <h2 className="font-display text-lg font-bold text-[#071B46]">
                YouTube Upload Checklist
              </h2>
              <p className="mt-1 text-xs text-[#071B46]/65">
                Based on standard YouTube custom thumbnail specifications.
              </p>

              <ul className="mt-5 divide-y divide-[#071B46]/8">
                {checks.map((check) => (
                  <li key={check.label} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                    {check.status === 'pass' && (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F6E3C]" aria-hidden="true" />
                    )}
                    {check.status === 'warn' && (
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
                    )}
                    {check.status === 'fail' && (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B8111B]" aria-hidden="true" />
                    )}
                    <div>
                      <p className="text-sm font-semibold text-[#071B46]">
                        {check.label}
                        <span className="sr-only"> — {check.status}</span>
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#071B46]/70">
                        {check.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-[#F5222D]/25 bg-[#F5222D]/8 px-4 py-2.5 text-sm font-medium text-[#B8111B]">
                {error}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
