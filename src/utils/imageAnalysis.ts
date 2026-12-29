export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_RECOMMENDED_BYTES = 2 * 1024 * 1024; // 2 MB YouTube thumbnail guideline
export const MAX_SAFE_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB browser memory guard

export interface ImageMetadata {
  file: File;
  url: string;
  name: string;
  width: number;
  height: number;
  sizeBytes: number;
  mimeType: string;
  formatLabel: string;
  aspectRatioLabel: string;
  aspectRatioDecimal: number;
  is16By9: boolean;
  isUnder2Mb: boolean;
  meetsRecommendedResolution: boolean;
  meetsMinimumWidth: boolean;
  isSupportedYouTubeFormat: boolean;
}

export interface ReadabilityMetrics {
  avgLuminance: number; // 0..255
  rmsContrast: number; // 0..128 approx
  dynamicRange: number; // 5th to 95th percentile luminance spread
  darkPercent: number;
  midPercent: number;
  brightPercent: number;
  edgeDetailScore: number; // simple Sobel-lite gradient magnitude avg (0..100 normalized)
  guidance: {
    level: 'good' | 'caution';
    title: string;
    detail: string;
  }[];
  summaryLabel: string;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x || 1;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

export function getFormatLabel(mimeType: string, fileName: string): string {
  const lower = mimeType.toLowerCase();
  if (lower === 'image/jpeg' || lower === 'image/jpg') return 'JPG';
  if (lower === 'image/png') return 'PNG';
  if (lower === 'image/webp') return 'WebP';
  if (lower === 'image/gif') return 'GIF';
  const ext = fileName.split('.').pop()?.toUpperCase();
  return ext || 'Unknown';
}

export function validateImageFile(file: File): string | null {
  const lowerType = file.type.toLowerCase();
  const extMatch = /\.(jpe?g|png|webp)$/i.test(file.name);
  if (!ACCEPTED_IMAGE_TYPES.includes(lowerType) && !extMatch) {
    return 'Unsupported file type. Please choose a JPG, PNG, or WebP image.';
  }
  if (file.size === 0) {
    return 'This file appears to be empty. Please choose another image.';
  }
  if (file.size > MAX_SAFE_UPLOAD_BYTES) {
    return 'This file is larger than 25 MB. Please export a smaller JPG, PNG, or WebP image before checking it.';
  }
  return null;
}

export function computeAspectRatioLabel(width: number, height: number): {
  label: string;
  decimal: number;
  is16By9: boolean;
} {
  if (width <= 0 || height <= 0) {
    return { label: '—', decimal: 0, is16By9: false };
  }
  const decimal = width / height;
  const target = 16 / 9;
  const diff = Math.abs(decimal - target);
  const is16By9 = diff <= 0.025;
  const divisor = gcd(width, height);
  const rw = Math.round(width / divisor);
  const rh = Math.round(height / divisor);
  const label = is16By9 ? '16:9' : rw > 40 || rh > 40 ? `${decimal.toFixed(2)}:1` : `${rw}:${rh}`;
  return { label, decimal, is16By9 };
}

export function loadImageMetadata(file: File): Promise<ImageMetadata> {
  return new Promise((resolve, reject) => {
    const error = validateImageFile(file);
    if (error) {
      reject(new Error(error));
      return;
    }

    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      if (!width || !height) {
        URL.revokeObjectURL(url);
        reject(new Error('Could not read image dimensions from this file.'));
        return;
      }

      const ratio = computeAspectRatioLabel(width, height);
      const formatLabel = getFormatLabel(file.type, file.name);
      const isSupportedYouTubeFormat = ['JPG', 'PNG', 'WebP', 'GIF'].includes(formatLabel);

      resolve({
        file,
        url,
        name: file.name,
        width,
        height,
        sizeBytes: file.size,
        mimeType: file.type || 'image/unknown',
        formatLabel,
        aspectRatioLabel: ratio.label,
        aspectRatioDecimal: ratio.decimal,
        is16By9: ratio.is16By9,
        isUnder2Mb: file.size <= MAX_RECOMMENDED_BYTES,
        meetsRecommendedResolution: width >= 1280 && height >= 720,
        meetsMinimumWidth: width >= 640,
        isSupportedYouTubeFormat,
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('This file could not be decoded as a valid image. Please try another JPG, PNG, or WebP file.'));
    };

    img.src = url;
  });
}

export function analyzeThumbnailReadability(imageUrl: string): Promise<ReadabilityMetrics> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const sampleWidth = 240;
        const sampleHeight = Math.max(90, Math.round((img.naturalHeight / img.naturalWidth) * sampleWidth));
        const canvas = document.createElement('canvas');
        canvas.width = sampleWidth;
        canvas.height = sampleHeight;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          reject(new Error('Canvas context is not available in this browser.'));
          return;
        }
        ctx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
        const { data } = ctx.getImageData(0, 0, sampleWidth, sampleHeight);
        const pixelCount = sampleWidth * sampleHeight;
        const luminances = new Float32Array(pixelCount);

        let sum = 0;
        let dark = 0;
        let mid = 0;
        let bright = 0;
        const hist = new Uint32Array(256);

        for (let i = 0; i < pixelCount; i++) {
          const idx = i * 4;
          const lum = 0.2126 * data[idx] + 0.7152 * data[idx + 1] + 0.0722 * data[idx + 2];
          luminances[i] = lum;
          sum += lum;
          const bucket = Math.min(255, Math.max(0, Math.round(lum)));
          hist[bucket]++;
          if (lum < 85) dark++;
          else if (lum < 170) mid++;
          else bright++;
        }

        const avgLuminance = sum / pixelCount;
        let varianceSum = 0;
        for (let i = 0; i < pixelCount; i++) {
          const diff = luminances[i] - avgLuminance;
          varianceSum += diff * diff;
        }
        const rmsContrast = Math.sqrt(varianceSum / pixelCount);

        const p5Target = Math.floor(pixelCount * 0.05);
        const p95Target = Math.floor(pixelCount * 0.95);
        let cumulative = 0;
        let p5 = 0;
        let p95 = 255;
        let foundP5 = false;
        for (let b = 0; b < 256; b++) {
          cumulative += hist[b];
          if (!foundP5 && cumulative >= p5Target) {
            p5 = b;
            foundP5 = true;
          }
          if (cumulative >= p95Target) {
            p95 = b;
            break;
          }
        }
        const dynamicRange = p95 - p5;

        // Simple adjacent luminance gradient magnitude to estimate visual busyness/detail
        let gradSum = 0;
        let gradCount = 0;
        for (let y = 0; y < sampleHeight - 1; y++) {
          for (let x = 0; x < sampleWidth - 1; x++) {
            const idx = y * sampleWidth + x;
            const gx = Math.abs(luminances[idx + 1] - luminances[idx]);
            const gy = Math.abs(luminances[idx + sampleWidth] - luminances[idx]);
            gradSum += gx + gy;
            gradCount++;
          }
        }
        const edgeDetailScore = Math.min(100, Math.round((gradSum / Math.max(1, gradCount)) * 2.2));

        const darkPercent = Math.round((dark / pixelCount) * 100);
        const midPercent = Math.round((mid / pixelCount) * 100);
        const brightPercent = Math.max(0, 100 - darkPercent - midPercent);

        const guidance: ReadabilityMetrics['guidance'] = [];

        if (rmsContrast < 42) {
          guidance.push({
            level: 'caution',
            title: 'Low overall contrast spread',
            detail:
              'Most pixels sit in a narrow brightness range. Increasing brightness separation between your foreground subject (or text) and background can improve small-size legibility.',
          });
        } else if (rmsContrast > 88) {
          guidance.push({
            level: 'good',
            title: 'Strong light-to-dark separation',
            detail:
              'The image contains distinct bright and dark areas, which typically helps key shapes stay visible in small browse feeds and grayscale tests.',
          });
        } else {
          guidance.push({
            level: 'good',
            title: 'Balanced tonal contrast',
            detail:
              'Contrast spread sits in a healthy range. Confirm with the 168px preview that your main focal point still pops clearly against its immediate background.',
          });
        }

        if (avgLuminance < 62) {
          guidance.push({
            level: 'caution',
            title: 'Predominantly dark exposure',
            detail:
              'Large dark areas can blend into YouTube Dark Mode backgrounds. Adding subtle edge lighting, a lighter subject, or a faint frame separation helps the edges read cleanly.',
          });
        } else if (avgLuminance > 205) {
          guidance.push({
            level: 'caution',
            title: 'Predominantly bright exposure',
            detail:
              'Very bright images can blend into YouTube Light Mode pages. Check whether darker subject outlines or deeper shadows give the thumbnail clear outer boundaries.',
          });
        } else {
          guidance.push({
            level: 'good',
            title: 'Comfortable mid-range brightness',
            detail:
              'Average brightness avoids extreme washes, helping the thumbnail remain clear on both light and dark interface themes.',
          });
        }

        if (edgeDetailScore >= 60) {
          guidance.push({
            level: 'caution',
            title: 'High visual detail density',
            detail:
              'This image has lots of fine texture or competing edges. Look closely at the 120px and Blur previews to verify clutter does not obscure your main message.',
          });
        } else {
          guidance.push({
            level: 'good',
            title: 'Clean visual simplicity',
            detail:
              'Detail density appears moderate, which usually translates cleanly when scaled down to sidebar and mobile dimensions.',
          });
        }

        const cautionCount = guidance.filter((g) => g.level === 'caution').length;
        const summaryLabel =
          cautionCount === 0
            ? 'Clear separation detected'
            : cautionCount === 1
              ? 'One visibility item to review'
              : 'Review contrast & exposure';

        resolve({
          avgLuminance: Math.round(avgLuminance),
          rmsContrast: Math.round(rmsContrast),
          dynamicRange: Math.round(dynamicRange),
          darkPercent,
          midPercent,
          brightPercent,
          edgeDetailScore,
          guidance,
          summaryLabel,
        });
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Failed to analyze image pixels locally.'));
      }
    };
    img.onerror = () => reject(new Error('Could not load image for local pixel analysis.'));
    img.src = imageUrl;
  });
}

export function createSampleThumbnailFile(variant: 'A' | 'B' | 'C' = 'A'): Promise<File> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Canvas not supported.'));
      return;
    }

    if (variant === 'A') {
      const grad = ctx.createLinearGradient(0, 0, 1280, 720);
      grad.addColorStop(0, '#071B46');
      grad.addColorStop(0.6, '#0F3682');
      grad.addColorStop(1, '#1A5BC4');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 720);

      // Subtle glow circle
      const glow = ctx.createRadialGradient(930, 340, 20, 930, 340, 340);
      glow.addColorStop(0, 'rgba(67, 136, 232, 0.72)');
      glow.addColorStop(1, 'rgba(7, 27, 70, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1280, 720);

      // Graphic card on right
      ctx.save();
      ctx.translate(930, 360);
      ctx.rotate(-0.08);
      ctx.fillStyle = '#F5222D';
      roundRect(ctx, -180, -125, 360, 250, 44);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-40, -58);
      ctx.lineTo(68, 0);
      ctx.lineTo(-40, 58);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Left typography
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 94px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('BETTER', 78, 286);
      ctx.fillStyle = '#7FB4FF';
      ctx.fillText('THUMBNAILS', 78, 392);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = '600 42px "DM Sans", system-ui, sans-serif';
      ctx.fillText('Simple workflow guide', 82, 470);
    } else if (variant === 'B') {
      const grad = ctx.createLinearGradient(0, 0, 1280, 720);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(1, '#E6EEFB');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 720);

      ctx.fillStyle = '#071B46';
      ctx.fillRect(0, 560, 1280, 160);

      ctx.fillStyle = '#F5222D';
      roundRect(ctx, 84, 120, 290, 86, 18);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 46px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('DRAFT B', 132, 180);

      ctx.fillStyle = '#071B46';
      ctx.font = '800 108px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('LESS CLUTTER', 84, 340);
      ctx.fillStyle = '#4388E8';
      ctx.fillText('CLEARER FOCUS', 84, 464);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 40px "DM Sans", system-ui, sans-serif';
      ctx.fillText('Sample 1280 × 720 thumbnail canvas', 84, 654);
    } else {
      const grad = ctx.createLinearGradient(0, 0, 1280, 720);
      grad.addColorStop(0, '#B9131C');
      grad.addColorStop(0.55, '#F5222D');
      grad.addColorStop(1, '#FF6859');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1280, 720);

      ctx.fillStyle = 'rgba(7, 27, 70, 0.24)';
      ctx.beginPath();
      ctx.arc(1050, 180, 280, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 118px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('16 : 9', 88, 305);
      ctx.font = '700 72px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('CHECK BEFORE', 88, 415);
      ctx.fillText('YOU PUBLISH', 88, 505);
    }

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Could not generate sample image.'));
          return;
        }
        const file = new File([blob], `creatorclick-sample-${variant.toLowerCase()}.jpg`, {
          type: 'image/jpeg',
        });
        resolve(file);
      },
      'image/jpeg',
      0.92,
    );
  });
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}
