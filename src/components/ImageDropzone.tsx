import { ChangeEvent, DragEvent, useRef, useState } from 'react';
import { ImageUp, Sparkles } from 'lucide-react';

interface ImageDropzoneProps {
  onFileSelected: (file: File) => void;
  onLoadSample?: () => void;
  sampleLabel?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  errorMessage?: string | null;
  disabled?: boolean;
  id?: string;
}

export function ImageDropzone({
  onFileSelected,
  onLoadSample,
  sampleLabel = 'Try sample 1280×720 image',
  title = 'Upload a thumbnail image',
  subtitle = 'Drag and drop JPG, PNG, or WebP — processed locally in your browser.',
  compact = false,
  errorMessage,
  disabled = false,
  id,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onFileSelected(file);
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelected(file);
    }
    event.target.value = '';
  };

  return (
    <div className="w-full">
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        aria-label={title}
        className={`flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed text-center transition-all duration-200 ${
          compact ? 'px-4 py-7' : 'px-6 py-12'
        } ${
          isDragging
            ? 'border-[#4388E8] bg-[#EBF3FE] scale-[1.005]'
            : 'border-[#071B46]/18 bg-[#F5F7FC] hover:border-[#4388E8] hover:bg-[#EBF3FE]/60'
        } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
      >
        <input
          id={id}
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          onChange={handleChange}
          className="sr-only"
          disabled={disabled}
        />

        <div
          className={`mb-4 flex items-center justify-center rounded-2xl bg-white text-[#4388E8] shadow-[0_8px_20px_-6px_rgba(67,136,232,0.28)] ${
            compact ? 'h-12 w-12' : 'h-14 w-14'
          }`}
        >
          <ImageUp className={compact ? 'h-6 w-6' : 'h-7 w-7'} aria-hidden="true" />
        </div>

        <p className={`font-display font-bold text-[#071B46] ${compact ? 'text-sm' : 'text-base'}`}>{title}</p>
        <p className={`mt-1.5 max-w-md text-[#071B46]/65 ${compact ? 'text-xs' : 'text-sm'}`}>{subtitle}</p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#071B46] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#102B66]">
            Choose Image
          </span>
          {onLoadSample && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onLoadSample();
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#071B46]/15 bg-white px-4 py-2 text-sm font-medium text-[#071B46] transition-colors hover:border-[#4388E8] hover:text-[#4388E8]"
            >
              <Sparkles className="h-4 w-4 text-[#F5222D]" aria-hidden="true" />
              {sampleLabel}
            </button>
          )}
        </div>
      </div>

      {errorMessage && (
        <p role="alert" className="mt-3 rounded-xl border border-[#F5222D]/25 bg-[#F5222D]/8 px-4 py-2.5 text-sm font-medium text-[#B8111B]">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
