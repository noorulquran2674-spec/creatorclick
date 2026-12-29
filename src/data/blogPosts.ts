export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  metaDescription: string;
  accent: 'blue' | 'red' | 'navy' | 'teal';
  coverSymbol: 'dimensions' | 'title' | 'compare' | 'readability';
  sections: BlogSection[];
  relatedToolSlug: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'youtube-thumbnail-dimensions-guide',
    title: 'YouTube Thumbnail Dimensions Guide: Sizes, Ratios, and File Limits',
    category: 'Thumbnails',
    publishedDate: 'March 12, 2026',
    readTime: '5 min read',
    excerpt:
      'A clear reference for YouTube thumbnail resolution, 16:9 framing, file compression under 2 MB, and keeping critical elements away from the duration stamp.',
    metaDescription:
      'Learn the recommended YouTube thumbnail dimensions (1280×720), 16:9 aspect ratio, supported formats, 2 MB limit, and timestamp safe-zone tips.',
    accent: 'blue',
    coverSymbol: 'dimensions',
    relatedToolSlug: 'thumbnail-size-checker',
    sections: [
      {
        heading: 'What are the official YouTube thumbnail specs?',
        paragraphs: [
          'For standard horizontal YouTube videos, the recommended thumbnail resolution is 1280×720 pixels at a 16:9 aspect ratio. YouTube requires a minimum width of 640 pixels and a file size under 2 MB for custom thumbnail uploads.',
          'Following those exact proportions keeps your artwork crisp on large desktop displays and prevents awkward side cropping on smart TVs or mobile feeds.',
        ],
        table: {
          headers: ['Specification', 'Recommended Value', 'Notes'],
          rows: [
            ['Resolution', '1280 × 720 px', 'Minimum width is 640 px'],
            ['Aspect Ratio', '16:9 (1.78:1)', 'Avoid 4:3 or square crops'],
            ['Maximum File Size', 'Under 2 MB', 'JPG compresses photos efficiently'],
            ['File Formats', 'JPG, PNG, WebP', 'GIF is also accepted for static stills'],
          ],
        },
      },
      {
        heading: 'Choosing between JPG, PNG, and WebP',
        paragraphs: [
          'JPG works best for photography, reaction frames, and complex color gradients because lossy compression keeps rich visuals well under the 2 MB ceiling. Saving at 85–92% quality typically maintains crisp edges without bloated files.',
          'PNG is helpful when your thumbnail relies on flat geometric graphics or ultra-sharp vector text, though photographic PNG exports frequently cross 2 MB. Modern WebP exports balance sharp detail and small file sizes effectively.',
        ],
      },
      {
        heading: 'Respecting the bottom-right timestamp safe zone',
        paragraphs: [
          'Every video thumbnail displayed in YouTube browse, search, and suggested feeds receives a dark duration label in the bottom-right corner. On compact sidebar previews, that timestamp covers a surprisingly large slice of the frame.',
          'Avoid placing faces, essential words, numbers, or directional arrows inside the bottom-right 20% width and 22% height area. Checking your artwork with the safe-zone toggle in Thumbnail Size Checker catches overlaps before you export the final file.',
        ],
      },
      {
        heading: 'Why 1920×1080 exports can still make sense',
        paragraphs: [
          'Some designers work at 1920×1080 (still 16:9) so they can inspect crisp typography up close or reuse assets in 1080p video intros. Just remember to compress the final upload file below 2 MB—otherwise YouTube will reject the file during upload.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-write-clear-youtube-titles',
    title: 'How to Write Clear YouTube Titles That Hold Up on Mobile',
    category: 'Titles',
    publishedDate: 'March 4, 2026',
    readTime: '4 min read',
    excerpt:
      'YouTube lets you enter 100 characters, yet mobile feeds cut titles off much earlier. Here is a practical way to structure titles without losing meaning.',
    metaDescription:
      'Practical guidelines for writing clear YouTube video titles that fit under 100 characters and keep key words visible on mobile screens.',
    accent: 'red',
    coverSymbol: 'title',
    relatedToolSlug: 'youtube-title-checker',
    sections: [
      {
        heading: 'Understanding the 100-character limit vs. visible space',
        paragraphs: [
          'YouTube allows up to 100 characters in a title field, including spaces, numbers, and punctuation. However, most viewers browsing on phones or compact sidebars only see the first 50 to 60 characters before an ellipsis cuts the rest away.',
          'That gap means your title needs to communicate its main subject right away instead of saving the core hook for the final three words.',
        ],
      },
      {
        heading: 'Practical habits for sharper video titles',
        paragraphs: [
          'Clear titles set an honest expectation that matches the opening thirty seconds of your video. Consider these habits when editing a draft:',
        ],
        bullets: [
          'Lead with the primary subject, outcome, or question inside the first five words.',
          'Remove repeated filler phrases such as “In this video I show you how to” when the verb alone does the job.',
          'Avoid duplicating the exact text already placed on your thumbnail—let the title and image complement each other.',
          'Reserve ALL CAPS for at most one short emphasis word instead of shouting the entire headline.',
          'Use natural spacing and skip chains of exclamation marks or mismatched brackets.',
        ],
      },
      {
        heading: 'Pairing titles with thumbnails before upload',
        paragraphs: [
          'A title rarely appears in isolation. Whenever someone scrolls a feed, their eye reads the thumbnail and title as one package. If the thumbnail asks a visual question or highlights a clear object, the title can provide context, timeframe, or stakes.',
          'Try pasting three distinct variations into Title Comparison, shorten the weakest phrasing, and preview your strongest option inside Thumbnail Preview Studio to read both elements together.',
        ],
      },
    ],
  },
  {
    slug: 'comparing-youtube-thumbnails-objectively',
    title: 'How to Compare YouTube Thumbnails Objectively Before You Publish',
    category: 'Workflow',
    publishedDate: 'February 21, 2026',
    readTime: '5 min read',
    excerpt:
      'Skip guesswork and evaluate two or three thumbnail drafts using a repeatable checklist focused on clarity, technical quality, and visual separation.',
    metaDescription:
      'Use an objective side-by-side checklist to compare YouTube thumbnail drafts for clarity, framing, file size, and legibility before publishing.',
    accent: 'navy',
    coverSymbol: 'compare',
    relatedToolSlug: 'thumbnail-comparison',
    sections: [
      {
        heading: 'Why creators benefit from building 2 to 3 drafts',
        paragraphs: [
          'Spending every minute polishing a single thumbnail layout can create tunnel vision. Building two or three genuinely different compositions—for example, a close-up subject, a wide before-and-after, and a minimal object focal point—gives you real choices to evaluate.',
          'Instead of asking which image looks prettiest at full zoom on a 27-inch monitor, place your drafts side by side at realistic viewing sizes.',
        ],
      },
      {
        heading: 'A four-point side-by-side review checklist',
        paragraphs: [
          'When opening your options inside Thumbnail Comparison, walk through these concrete checks:',
        ],
        bullets: [
          'One clear focal point: Can a viewer tell what the video is about in less than one second when the image is shrunk down?',
          'Clean edge framing: Does every draft match 16:9 without accidental black borders or cramped crops?',
          'File readiness: Is the chosen draft sharp, free of visible compression banding, and under YouTube’s 2 MB upload limit?',
          'Honest story match: Does the visual accurately represent what actually happens in the video?',
        ],
      },
      {
        heading: 'What a browser preview can and cannot tell you',
        paragraphs: [
          'Browser-based comparison tools excel at catching technical flaws, illegible text, cropped faces, and cluttered compositions. They cannot predict audience taste or actual YouTube click-through rate (CTR).',
          'Once your video is live, use YouTube Studio’s native Test & Compare tool if available on your channel to measure real viewer behavior across multiple thumbnails.',
        ],
      },
    ],
  },
  {
    slug: 'mobile-thumbnail-readability-checklist',
    title: 'Mobile Thumbnail Readability Checklist: Making Small Screens Easy to Scan',
    category: 'Design',
    publishedDate: 'February 9, 2026',
    readTime: '4 min read',
    excerpt:
      'A thumbnail designed on a wide desktop monitor often breaks down at 168 pixels wide. Use grayscale and small-size previews to catch legibility issues early.',
    metaDescription:
      'Keep your YouTube thumbnails legible on small mobile screens with a checklist covering text size, luminance contrast, clutter, and grayscale squint tests.',
    accent: 'teal',
    coverSymbol: 'readability',
    relatedToolSlug: 'thumbnail-readability-checker',
    sections: [
      {
        heading: 'Design for the smallest size first',
        paragraphs: [
          'While designers build thumbnails at 1280×720 or larger, viewers frequently encounter them at 320 pixels wide on browse grids, 168 pixels wide in suggested sidebars, and roughly 120 pixels wide in compact carousels.',
          'Thin script fonts, tiny background labels, and intricate visual collages blur together at those dimensions. Zooming out early saves time and keeps your layout focused.',
        ],
      },
      {
        heading: 'Why luminance contrast beats bright colors alone',
        paragraphs: [
          'Two bright colors can look vivid side by side at full size yet blend together if they share similar brightness. Converting your preview to grayscale exposes this immediately: if a headline disappears into its background in black and white, adjust brightness or add subtle separation.',
          'Darkening a busy photo slightly behind crisp white text—or placing a dark subject against a softly lit backdrop—creates instant clarity without needing heavy visual clutter.',
        ],
      },
      {
        heading: 'Quick pre-export readability checklist',
        paragraphs: [
          'Before finalizing your export, run these quick checks:',
        ],
        bullets: [
          'Keep on-thumbnail text brief (typically 2 to 4 strong words when text is needed at all).',
          'Preview at 168×94 pixels and confirm the primary subject and headline are instantly distinguishable.',
          'Toggle grayscale in Thumbnail Readability Checker to verify tonal separation.',
          'Toggle light blur to simulate peripheral scrolling—major shapes should still stand out clearly.',
          'Keep the bottom-right corner free of key words or numeric callouts.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
