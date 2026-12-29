export interface PreviewExportOptions {
  imageUrl: string;
  title: string;
  channelName: string;
  viewsText: string;
  duration: string;
  theme: 'light' | 'dark';
}

export function downloadCompositePreview(options: PreviewExportOptions): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const width = 960;
        const padding = 48;
        const thumbWidth = width - padding * 2;
        const thumbHeight = Math.round((thumbWidth * 9) / 16);
        const infoHeight = 168;
        const height = padding + thumbHeight + infoHeight + padding;

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }

        const isDark = options.theme === 'dark';
        ctx.fillStyle = isDark ? '#0F0F0F' : '#FFFFFF';
        ctx.fillRect(0, 0, width, height);

        // Draw thumbnail rounded container (cover crop to 16:9)
        ctx.save();
        drawRoundedRect(ctx, padding, padding, thumbWidth, thumbHeight, 20);
        ctx.clip();

        const imgAspect = img.naturalWidth / img.naturalHeight;
        const boxAspect = thumbWidth / thumbHeight;
        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;
        if (imgAspect > boxAspect) {
          sw = img.naturalHeight * boxAspect;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = img.naturalWidth / boxAspect;
          sy = (img.naturalHeight - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, padding, padding, thumbWidth, thumbHeight);
        ctx.restore();

        // Draw timestamp label
        if (options.duration.trim()) {
          ctx.font = '600 22px system-ui, -apple-system, sans-serif';
          const textW = ctx.measureText(options.duration.trim()).width;
          const badgeW = textW + 24;
          const badgeH = 38;
          const bx = padding + thumbWidth - badgeW - 18;
          const by = padding + thumbHeight - badgeH - 18;
          ctx.fillStyle = 'rgba(0, 0, 0, 0.82)';
          drawRoundedRect(ctx, bx, by, badgeW, badgeH, 8);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.textBaseline = 'middle';
          ctx.fillText(options.duration.trim(), bx + 12, by + badgeH / 2 + 1);
        }

        // Channel avatar circle
        const infoTop = padding + thumbHeight + 28;
        ctx.fillStyle = '#071B46';
        ctx.beginPath();
        ctx.arc(padding + 28, infoTop + 28, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 24px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const initial = (options.channelName.trim()[0] || 'C').toUpperCase();
        ctx.fillText(initial, padding + 28, infoTop + 29);

        // Title wrapping (max 2 lines)
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = isDark ? '#F1F1F1' : '#0F0F0F';
        ctx.font = '600 30px system-ui, -apple-system, sans-serif';
        const textX = padding + 78;
        const maxTextW = thumbWidth - 78;
        const lines = wrapText(ctx, options.title.trim() || 'Untitled YouTube Video', maxTextW, 2);
        lines.forEach((line, index) => {
          ctx.fillText(line, textX, infoTop + index * 38);
        });

        // Channel + views line
        const metaTop = infoTop + lines.length * 38 + 10;
        ctx.fillStyle = isDark ? '#AAAAAA' : '#606060';
        ctx.font = '400 22px system-ui, -apple-system, sans-serif';
        ctx.fillText(
          `${options.channelName.trim() || 'Your Channel'}  ·  ${options.viewsText.trim() || '12K views · 2 days ago'}`,
          textX,
          metaTop,
        );

        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'creatorclick-thumbnail-preview.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        resolve();
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Failed to export preview image.'));
      }
    };
    img.onerror = () => reject(new Error('Could not read uploaded image for export.'));
    img.src = options.imageUrl;
  });
}

function drawRoundedRect(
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

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const candidate = current ? `${current} ${words[i]}` : words[i];
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (lines.length === maxLines - 1) {
        let last = words.slice(i).join(' ');
        while (last.length > 0 && ctx.measureText(`${last}…`).width > maxWidth) {
          last = last.slice(0, -1);
        }
        lines.push(`${last.trimEnd()}…`);
        return lines;
      }
      current = words[i];
    }
  }
  if (current) lines.push(current);
  return lines;
}
