import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Monitor,
  Moon,
  RefreshCw,
  Smartphone,
  Sun,
  Trash2,
  LayoutList,
} from 'lucide-react';
import { ImageDropzone } from '../components/ImageDropzone';
import {
  ImageMetadata,
  createSampleThumbnailFile,
  formatBytes,
  loadImageMetadata,
} from '../utils/imageAnalysis';
import { downloadCompositePreview } from '../utils/canvasExport';

type PreviewMode = 'desktop' | 'mobile' | 'small';

export function ThumbnailPreviewStudio() {
  const [image, setImage] = useState<ImageMetadata | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [mode, setMode] = useState<PreviewMode>('desktop');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [title, setTitle] = useState('How to Design Clear YouTube Thumbnails for Mobile Viewers');
  const [channelName, setChannelName] = useState('Your Channel');
  const [viewsText, setViewsText] = useState('14K views · 2 days ago');
  const [duration, setDuration] = useState('10:24');
  const [isExporting, setIsExporting] = useState(false);

  const replaceInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (image?.url) {
        URL.revokeObjectURL(image.url);
      }
    };
  }, [image?.url]);

  const handleFile = async (file: File) => {
    setError(null);
    setNotice(null);
    try {
      const meta = await loadImageMetadata(file);
      setImage((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return meta;
      });
      setNotice(`Loaded ${meta.name} (${meta.width}×${meta.height} px, ${formatBytes(meta.sizeBytes)}).`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read this image file.');
    }
  };

  const handleLoadSample = async () => {
    setError(null);
    try {
      const sample = await createSampleThumbnailFile('A');
      await handleFile(sample);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create sample thumbnail.');
    }
  };

  const handleRemove = () => {
    if (image?.url) URL.revokeObjectURL(image.url);
    setImage(null);
    setError(null);
    setNotice(null);
  };

  const handleDownload = async () => {
    if (!image) return;
    setError(null);
    setIsExporting(true);
    try {
      await downloadCompositePreview({
        imageUrl: image.url,
        title,
        channelName,
        viewsText,
        duration,
        theme,
      });
      setNotice('Downloaded creatorclick-thumbnail-preview.png.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export preview image.');
    } finally {
      setIsExporting(false);
    }
  };

  const isDark = theme === 'dark';
  const surfaceClass = isDark
    ? 'bg-[#0F0F0F] text-[#F1F1F1] border-[#2B2B2B]'
    : 'bg-white text-[#0F0F0F] border-[#071B46]/10';
  const metaTextClass = isDark ? 'text-[#AAAAAA]' : 'text-[#606060]';

  return (
    <div className="space-y-6">
      {!image ? (
        <ImageDropzone
          id="preview-studio-upload"
          title="Upload your thumbnail to preview"
          subtitle="Supports JPG, PNG, and WebP. Your image stays 100% inside your browser and is never uploaded to any server."
          onFileSelected={handleFile}
          onLoadSample={handleLoadSample}
          errorMessage={error}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[#071B46]/10 bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-[#071B46]">{image.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-[#071B46]/60 tabular-nums">
                    {image.width}×{image.height} px · {image.aspectRatioLabel} · {formatBytes(image.sizeBytes)}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs font-medium text-[#4388E8]">
                  {image.formatLabel}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <input
                  ref={replaceInputRef}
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
                  onClick={() => replaceInputRef.current?.click()}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3 text-sm font-semibold text-[#071B46] transition-colors hover:border-[#4388E8] hover:text-[#4388E8]"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Replace
                </button>
                <button
                  type="button"
                  onClick={handleRemove}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#F5222D]/20 bg-[#F5222D]/6 px-3.5 text-sm font-semibold text-[#B8111B] transition-colors hover:bg-[#F5222D]/12"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  Remove
                </button>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#071B46]/10 bg-white p-5">
              <h2 className="font-display text-sm font-bold text-[#071B46]">Preview Details</h2>

              <div>
                <label htmlFor="preview-title" className="block text-xs font-semibold text-[#071B46]/75">
                  Video Title
                </label>
                <textarea
                  id="preview-title"
                  rows={2}
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3.5 py-2.5 text-sm text-[#071B46] focus:border-[#4388E8] focus:bg-white focus:outline-none"
                />
                <p className="mt-1 text-right font-mono text-[11px] text-[#071B46]/50 tabular-nums">
                  {title.length} / 100 recommended
                </p>
              </div>

              <div>
                <label htmlFor="preview-channel" className="block text-xs font-semibold text-[#071B46]/75">
                  Channel Name
                </label>
                <input
                  id="preview-channel"
                  type="text"
                  value={channelName}
                  onChange={(e) => setChannelName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3.5 py-2 text-sm text-[#071B46] focus:border-[#4388E8] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="preview-duration" className="block text-xs font-semibold text-[#071B46]/75">
                    Duration Label
                  </label>
                  <input
                    id="preview-duration"
                    type="text"
                    maxLength={12}
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="10:24"
                    className="mt-1.5 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3 py-2 font-mono text-sm text-[#071B46] tabular-nums focus:border-[#4388E8] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="preview-views" className="block text-xs font-semibold text-[#071B46]/75">
                    Views / Age Line
                  </label>
                  <input
                    id="preview-views"
                    type="text"
                    value={viewsText}
                    onChange={(e) => setViewsText(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#071B46]/15 bg-[#F5F7FC] px-3 py-2 text-sm text-[#071B46] focus:border-[#4388E8] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownload}
                disabled={isExporting}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5222D] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(245,34,45,0.65)] transition-colors hover:bg-[#D4131E] disabled:opacity-60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {isExporting ? 'Exporting PNG…' : 'Download Preview PNG'}
              </button>
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-[#F5222D]/25 bg-[#F5222D]/8 px-4 py-2.5 text-sm font-medium text-[#B8111B]">
                {error}
              </p>
            )}
            {notice && !error && (
              <p role="status" className="flex items-start gap-2 rounded-xl border border-[#4388E8]/25 bg-[#EBF3FE] px-4 py-2.5 text-xs font-medium text-[#071B46]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4388E8]" aria-hidden="true" />
                <span>{notice}</span>
              </p>
            )}
          </div>

          {/* Preview Stage */}
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#071B46]/10 bg-white p-3">
              <div role="group" aria-label="Preview layout mode" className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F5F7FC] p-1">
                <button
                  type="button"
                  onClick={() => setMode('desktop')}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                    mode === 'desktop' ? 'bg-[#071B46] text-white' : 'text-[#071B46]/70 hover:text-[#071B46]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  Desktop Feed
                </button>
                <button
                  type="button"
                  onClick={() => setMode('mobile')}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                    mode === 'mobile' ? 'bg-[#071B46] text-white' : 'text-[#071B46]/70 hover:text-[#071B46]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  Mobile Feed
                </button>
                <button
                  type="button"
                  onClick={() => setMode('small')}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                    mode === 'small' ? 'bg-[#071B46] text-white' : 'text-[#071B46]/70 hover:text-[#071B46]'
                  }`}
                >
                  <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
                  Small Size
                </button>
              </div>

              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#071B46]/12 bg-[#F5F7FC] px-3.5 text-xs font-semibold text-[#071B46] transition-colors hover:border-[#4388E8]"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#F5A623]" aria-hidden="true" />
                    Light Preview
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#071B46]" aria-hidden="true" />
                    Dark Preview
                  </>
                )}
              </button>
            </div>

            <div
              className={`rounded-2xl border p-6 transition-colors sm:p-8 ${surfaceClass}`}
            >
              {mode === 'desktop' && (
                <div className="mx-auto max-w-[400px]">
                  <p className={`mb-3 text-xs font-medium ${metaTextClass}`}>
                    Desktop Home Feed Card (~360–400 px wide)
                  </p>
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black/10">
                    <img
                      src={image.url}
                      alt={`Desktop preview of ${image.name}`}
                      className="h-full w-full object-cover"
                    />
                    {duration.trim() && (
                      <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white tabular-nums">
                        {duration.trim()}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#071B46] text-xs font-bold text-white">
                      {(channelName.trim()[0] || 'C').toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-[15px] font-semibold leading-snug">
                        {title.trim() || 'Untitled YouTube Video'}
                      </p>
                      <p className={`mt-1 text-xs ${metaTextClass}`}>
                        {channelName.trim() || 'Your Channel'}
                      </p>
                      <p className={`text-xs ${metaTextClass}`}>
                        {viewsText.trim() || '14K views · 2 days ago'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {mode === 'mobile' && (
                <div className="mx-auto max-w-[360px] overflow-hidden rounded-3xl border-4 border-[#071B46]/15">
                  <div className={`px-4 py-2 text-center text-[11px] font-medium ${metaTextClass}`}>
                    Mobile Feed Simulation (360 px)
                  </div>
                  <div className="relative aspect-video w-full overflow-hidden bg-black/10">
                    <img
                      src={image.url}
                      alt={`Mobile preview of ${image.name}`}
                      className="h-full w-full object-cover"
                    />
                    {duration.trim() && (
                      <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white tabular-nums">
                        {duration.trim()}
                      </span>
                    )}
                  </div>
                  <div className="flex items-start gap-3 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5222D] text-xs font-bold text-white">
                      {(channelName.trim()[0] || 'C').toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-[14px] font-semibold leading-snug">
                        {title.trim() || 'Untitled YouTube Video'}
                      </p>
                      <p className={`mt-1 text-xs ${metaTextClass}`}>
                        {channelName.trim() || 'Your Channel'} · {viewsText.trim() || '14K views · 2 days ago'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {mode === 'small' && (
                <div className="mx-auto max-w-[440px] space-y-6">
                  <div>
                    <p className={`mb-2.5 text-xs font-medium ${metaTextClass}`}>
                      Suggested Sidebar Card (168 × 94 px)
                    </p>
                    <div className="flex items-start gap-2.5">
                      <div className="relative h-[94px] w-[168px] shrink-0 overflow-hidden rounded-lg bg-black/10">
                        <img
                          src={image.url}
                          alt={`Sidebar preview of ${image.name}`}
                          className="h-full w-full object-cover"
                        />
                        {duration.trim() && (
                          <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 font-mono text-[10px] font-semibold text-white tabular-nums">
                            {duration.trim()}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-[13px] font-semibold leading-tight">
                          {title.trim() || 'Untitled YouTube Video'}
                        </p>
                        <p className={`mt-1 text-[11px] ${metaTextClass}`}>
                          {channelName.trim() || 'Your Channel'}
                        </p>
                        <p className={`text-[11px] ${metaTextClass}`}>
                          {viewsText.trim() || '14K views · 2 days ago'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={`border-t pt-5 ${isDark ? 'border-white/10' : 'border-[#071B46]/10'}`}>
                    <p className={`mb-2.5 text-xs font-medium ${metaTextClass}`}>
                      Compact Strip Thumbnail (120 × 68 px)
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="relative h-[68px] w-[120px] shrink-0 overflow-hidden rounded-md bg-black/10">
                        <img
                          src={image.url}
                          alt={`Compact preview of ${image.name}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className={`text-xs leading-relaxed ${metaTextClass}`}>
                        Check whether your main subject and any on-image text stay distinguishable at this tiny scale.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
