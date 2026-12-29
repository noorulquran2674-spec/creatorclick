export const YOUTUBE_TITLE_LIMIT = 100;
export const MOBILE_SAFE_CHARS = 55;
export const DESKTOP_SAFE_CHARS = 70;

export interface TitleSuggestion {
  level: 'good' | 'caution' | 'issue';
  title: string;
  detail: string;
}

export interface TitleAnalysis {
  raw: string;
  trimmed: string;
  charCount: number;
  remaining: number;
  wordCount: number;
  isOverLimit: boolean;
  exceedsMobileSafe: boolean;
  exceedsDesktopSafe: boolean;
  mobilePreview: string;
  desktopPreview: string;
  lengthLabel: string;
  suggestions: TitleSuggestion[];
}

export function truncatePreview(text: string, limit: number): string {
  const clean = text.trim();
  if (clean.length <= limit) return clean;
  return `${clean.slice(0, limit).trimEnd()}…`;
}

export function analyzeTitle(raw: string): TitleAnalysis {
  const trimmed = raw.trim();
  const charCount = raw.length;
  const remaining = YOUTUBE_TITLE_LIMIT - charCount;
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const isOverLimit = charCount > YOUTUBE_TITLE_LIMIT;
  const exceedsMobileSafe = charCount > MOBILE_SAFE_CHARS;
  const exceedsDesktopSafe = charCount > DESKTOP_SAFE_CHARS;

  let lengthLabel = 'Empty';
  if (charCount > 0 && charCount < 25) lengthLabel = 'Short';
  else if (charCount <= MOBILE_SAFE_CHARS) lengthLabel = 'Mobile-friendly';
  else if (charCount <= DESKTOP_SAFE_CHARS) lengthLabel = 'Balanced desktop';
  else if (charCount <= YOUTUBE_TITLE_LIMIT) lengthLabel = 'Long (may truncate)';
  else lengthLabel = 'Over 100-char limit';

  const suggestions: TitleSuggestion[] = [];

  if (charCount === 0) {
    return {
      raw,
      trimmed,
      charCount,
      remaining,
      wordCount,
      isOverLimit,
      exceedsMobileSafe,
      exceedsDesktopSafe,
      mobilePreview: '',
      desktopPreview: '',
      lengthLabel,
      suggestions: [],
    };
  }

  if (isOverLimit) {
    suggestions.push({
      level: 'issue',
      title: `Over YouTube’s 100-character limit by ${charCount - YOUTUBE_TITLE_LIMIT}`,
      detail: 'YouTube will not save titles longer than 100 characters. Trim filler words or move extra context into your video description.',
    });
  } else if (exceedsDesktopSafe) {
    suggestions.push({
      level: 'caution',
      title: 'Likely truncated on both mobile and desktop feeds',
      detail: 'Put the clearest benefit or main topic inside the first 50–60 characters so readers understand the video before any cut-off.',
    });
  } else if (exceedsMobileSafe) {
    suggestions.push({
      level: 'caution',
      title: 'Fits desktop well, may shorten on narrow phones',
      detail: 'Check the mobile preview above to confirm the end of the title does not hold the only clue about the video topic.',
    });
  } else if (charCount < 20) {
    suggestions.push({
      level: 'caution',
      title: 'Very concise title',
      detail: 'Short titles are effortless to scan, but double-check that viewers still know specifically what they will learn or see.',
    });
  } else {
    suggestions.push({
      level: 'good',
      title: 'Fits comfortably on desktop and mobile',
      detail: 'At this length, viewers on most phone and laptop feeds will see the complete headline without ellipses.',
    });
  }

  // Capitalization check
  const letters = trimmed.replace(/[^a-zA-Z]/g, '');
  const upperLetters = trimmed.replace(/[^A-Z]/g, '');
  if (letters.length >= 10 && upperLetters.length / letters.length > 0.72) {
    suggestions.push({
      level: 'caution',
      title: 'Heavy all-caps formatting',
      detail: 'Writing most of a title in uppercase can slow reading speed and look abrasive. Try sentence case or title case with at most one emphasized word.',
    });
  }

  // Repeated punctuation check
  if (/[!?]{2,}/.test(trimmed)) {
    suggestions.push({
      level: 'caution',
      title: 'Repeated punctuation detected',
      detail: 'Using a single exclamation mark or question mark keeps headlines cleaner and more trustworthy to scan.',
    });
  }

  // Leading/trailing whitespace check
  if (raw !== trimmed) {
    suggestions.push({
      level: 'caution',
      title: 'Extra leading or trailing spaces',
      detail: 'Extra spaces count toward your 100-character budget without improving readability.',
    });
  }

  // Long uninterrupted word check
  const hasVeryLongWord = words.some((w) => w.length >= 22);
  if (hasVeryLongWord) {
    suggestions.push({
      level: 'caution',
      title: 'Contains a very long unbroken word or URL',
      detail: 'Long unbroken strings can force awkward wrapping on narrow mobile cards.',
    });
  }

  // Number / clarity check (gentle observation)
  if (/\d/.test(trimmed)) {
    suggestions.push({
      level: 'good',
      title: 'Includes a specific number',
      detail: 'Concrete numbers, years, or quantities often make a video topic quicker to understand at a glance.',
    });
  }

  // Filler opener check
  if (/^(how to|in this video|welcome to|my)\s/i.test(trimmed) && charCount > 60) {
    suggestions.push({
      level: 'caution',
      title: 'Opening words may push key terms right',
      detail: 'If your title is already long, starting directly with the subject or core result can keep important words visible on mobile.',
    });
  }

  return {
    raw,
    trimmed,
    charCount,
    remaining,
    wordCount,
    isOverLimit,
    exceedsMobileSafe,
    exceedsDesktopSafe,
    mobilePreview: truncatePreview(trimmed, MOBILE_SAFE_CHARS),
    desktopPreview: truncatePreview(trimmed, DESKTOP_SAFE_CHARS),
    lengthLabel,
    suggestions,
  };
}
