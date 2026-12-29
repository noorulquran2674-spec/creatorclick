export type ToolCategory = 'Thumbnail Tools' | 'Title Tools';

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  id:
    | 'preview-studio'
    | 'thumbnail-comparison'
    | 'size-checker'
    | 'title-checker'
    | 'title-comparison'
    | 'readability-checker';
  slug: string;
  path: string;
  name: string;
  shortName: string;
  category: ToolCategory;
  tagline: string;
  cardSummary: string;
  metaTitle: string;
  metaDescription: string;
  introAnswer: string;
  steps: { title: string; detail: string }[];
  limitationsNote: string;
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

export const TOOLS: ToolDefinition[] = [
  {
    id: 'preview-studio',
    slug: 'thumbnail-preview-studio',
    path: '/tools/thumbnail-preview-studio',
    name: 'Thumbnail Preview Studio',
    shortName: 'Preview Studio',
    category: 'Thumbnail Tools',
    tagline: 'See how your thumbnail sits inside real YouTube-style feed layouts before you publish.',
    cardSummary: 'Preview JPG, PNG, or WebP thumbnails in desktop, mobile, and small sidebar layouts.',
    metaTitle: 'YouTube Thumbnail Preview Studio – CreatorClick',
    metaDescription:
      'Preview your YouTube thumbnail on desktop, mobile, and small suggested-video layouts in light or dark mode. Free, browser-based, and private.',
    introAnswer:
      'Thumbnail Preview Studio renders your JPG, PNG, or WebP image locally inside realistic desktop home, mobile feed, and small sidebar video cards so you can inspect framing, title pairing, and timestamp overlap before uploading to YouTube.',
    steps: [
      {
        title: 'Upload a thumbnail image',
        detail: 'Choose a JPG, PNG, or WebP file from your device, or load the built-in sample canvas to explore the layout.',
      },
      {
        title: 'Add your video title and duration',
        detail: 'Type a working title, channel name, and runtime label to see how text sits beside your artwork and where the timestamp covers the corner.',
      },
      {
        title: 'Switch preview surfaces and save',
        detail: 'Toggle between Desktop, Mobile, and Small previews plus Light and Dark backgrounds, then download a PNG preview card to share with collaborators.',
      },
    ],
    limitationsNote:
      'Preview layouts approximate standard YouTube feed spacing and may vary slightly across devices, browsers, TV apps, or future YouTube interface updates. This tool does not predict clicks or impressions.',
    faqs: [
      {
        question: 'Does Thumbnail Preview Studio upload my image to a server?',
        answer:
          'No. Your file is loaded with a local browser object URL and drawn onto an HTML canvas on your device. Nothing leaves your browser.',
      },
      {
        question: 'Which image formats are supported?',
        answer:
          'You can preview JPG, JPEG, PNG, and WebP images. For best visual fidelity, use a 16:9 image sized at 1280×720 pixels or larger.',
      },
      {
        question: 'Can I save a copy of my preview to share for feedback?',
        answer:
          'Yes. Click Download Preview PNG to export a composite card containing your thumbnail, timestamp label, title, and channel line.',
      },
    ],
    relatedSlugs: ['thumbnail-size-checker', 'thumbnail-readability-checker', 'thumbnail-comparison'],
  },
  {
    id: 'thumbnail-comparison',
    slug: 'thumbnail-comparison',
    path: '/tools/thumbnail-comparison',
    name: 'Thumbnail Comparison',
    shortName: 'Thumbnail Compare',
    category: 'Thumbnail Tools',
    tagline: 'Place up to three thumbnail options side by side and compare technical specs clearly.',
    cardSummary: 'Compare up to three thumbnails side by side across dimensions, ratio, format, and size.',
    metaTitle: 'YouTube Thumbnail Comparison Tool – CreatorClick',
    metaDescription:
      'Upload up to three YouTube thumbnails side by side to compare dimensions, aspect ratios, file formats, file sizes, and small-size clarity locally.',
    introAnswer:
      'Thumbnail Comparison lets you review up to three thumbnail drafts side by side, comparing pixel dimensions, aspect ratio alignment, file format, file size, and scaled-down feed visibility without uploading images to any external server.',
    steps: [
      {
        title: 'Add two or three thumbnail drafts',
        detail: 'Upload images into Slots A, B, and C using JPG, PNG, or WebP files. You can replace or remove any slot individually.',
      },
      {
        title: 'Switch between full and feed scale',
        detail: 'View your drafts large for detail review, or shrink all slots to realistic browse-feed widths to see which focal subject reads more clearly.',
      },
      {
        title: 'Check the technical comparison table',
        detail: 'Verify exact pixel dimensions, aspect ratio, file format, file size against YouTube’s 2 MB ceiling, and 16:9 compatibility in one aligned table.',
      },
    ],
    limitationsNote:
      'CreatorClick does not predict which thumbnail will receive a higher click-through rate (CTR). Choosing the final winner is a creative decision—use YouTube Studio’s official Test & Compare feature after publishing to measure real viewer response.',
    faqs: [
      {
        question: 'Can this tool predict which thumbnail gets more clicks?',
        answer:
          'No. No static browser tool can reliably forecast viewer psychology or YouTube CTR. This tool helps you review objective file specs and visual clarity side by side.',
      },
      {
        question: 'How many thumbnails can I compare at once?',
        answer:
          'You can compare up to three thumbnail files simultaneously in Slots A, B, and C, and swap out individual files anytime.',
      },
      {
        question: 'What is the best file size comparison to watch for?',
        answer:
          'YouTube requires custom thumbnails to stay under 2 MB. If two drafts look identical, picking the smaller properly compressed file ensures smooth uploads.',
      },
    ],
    relatedSlugs: ['thumbnail-preview-studio', 'thumbnail-size-checker', 'thumbnail-readability-checker'],
  },
  {
    id: 'size-checker',
    slug: 'thumbnail-size-checker',
    path: '/tools/thumbnail-size-checker',
    name: 'Thumbnail Size Checker',
    shortName: 'Size Checker',
    category: 'Thumbnail Tools',
    tagline: 'Check exact pixel dimensions, aspect ratio, file format, and YouTube upload readiness.',
    cardSummary: 'Detect width, height, aspect ratio, file size, format, and timestamp safe-zone fit.',
    metaTitle: 'YouTube Thumbnail Size Checker – Dimensions & Ratio | CreatorClick',
    metaDescription:
      'Check your YouTube thumbnail width, height, aspect ratio, format, and 2 MB upload limit instantly in your browser with safe-zone preview.',
    introAnswer:
      'Thumbnail Size Checker inspects your image file directly in the browser to confirm pixel width, height, simplified aspect ratio, format, and file size against YouTube’s published custom thumbnail guidelines (1280×720 px, 16:9 ratio, minimum 640 px wide, under 2 MB).',
    steps: [
      {
        title: 'Select your thumbnail file',
        detail: 'Drop or choose any JPG, PNG, or WebP image. Dimensions and exact byte size are detected instantly without uploading.',
      },
      {
        title: 'Review the guideline checks',
        detail: 'Inspect clear pass, caution, or issue labels for recommended resolution, 16:9 aspect ratio, supported format, and the 2 MB file size limit.',
      },
      {
        title: 'Toggle the timestamp safe zone',
        detail: 'Preview the bottom-right region where YouTube overlays the video duration label so important text or faces are never blocked.',
      },
    ],
    limitationsNote:
      'Dimension and file-size checks reflect YouTube’s standard custom thumbnail specifications for regular videos. YouTube Shorts and channel banners use different aspect ratios.',
    faqs: [
      {
        question: 'What are the recommended YouTube thumbnail dimensions?',
        answer:
          'YouTube recommends 1280×720 pixels with a 16:9 aspect ratio and a minimum width of 640 pixels, saved as JPG, GIF, or PNG under 2 MB (WebP is also supported in modern upload flows).',
      },
      {
        question: 'What happens if my thumbnail is not 16:9?',
        answer:
          'Images with another aspect ratio such as 4:3 or 1:1 may be cropped automatically or show black bars in feed players, reducing usable artwork space.',
      },
      {
        question: 'Why does my image exceed 2 MB even at 1280×720?',
        answer:
          'Uncompressed PNG exports with complex photography or grain often exceed 2 MB. Exporting as a high-quality JPG or optimized WebP usually lowers file size dramatically while preserving sharpness.',
      },
    ],
    relatedSlugs: ['thumbnail-preview-studio', 'thumbnail-readability-checker', 'thumbnail-comparison'],
  },
  {
    id: 'title-checker',
    slug: 'youtube-title-checker',
    path: '/tools/youtube-title-checker',
    name: 'YouTube Title Checker',
    shortName: 'Title Checker',
    category: 'Title Tools',
    tagline: 'Count characters accurately, check truncation thresholds, and sharpen title readability.',
    cardSummary: 'Live 100-character counter, mobile truncation preview, and practical readability feedback.',
    metaTitle: 'YouTube Title Checker & Character Counter – CreatorClick',
    metaDescription:
      'Check your YouTube title length against the 100-character limit, preview mobile and desktop truncation, and review practical readability suggestions.',
    introAnswer:
      'YouTube Title Checker counts every character against YouTube’s 100-character title limit, displays how many characters remain, previews likely desktop and mobile truncation zones, and flags basic readability issues like all-caps phrasing or buried key words.',
    steps: [
      {
        title: 'Enter your draft video title',
        detail: 'Type or paste your title into the editor to watch the character meter, remaining count, and word count update live.',
      },
      {
        title: 'Inspect desktop and mobile previews',
        detail: 'Check whether your main promise stays visible within the first 50–60 characters commonly shown before truncation on narrow screens.',
      },
      {
        title: 'Review readability checks and copy',
        detail: 'Address any spacing, punctuation, or capitalization notices, then copy your finalized title with one click.',
      },
    ],
    limitationsNote:
      'Actual truncation depends on character width (narrow letters like “i” take less space than “W”), device screen size, font scaling, and YouTube layout. Title feedback uses transparent rule-based checks, not AI scoring or click predictions.',
    faqs: [
      {
        question: 'What is the maximum YouTube video title length?',
        answer:
          'YouTube allows up to 100 characters in a video title, including spaces, numbers, and punctuation.',
      },
      {
        question: 'How many characters appear before YouTube cuts off a title?',
        answer:
          'It varies by screen width and letter shape, but roughly 50–60 characters appear reliably on mobile feeds and 65–70 characters in most desktop browse views. Placing key words early keeps the meaning intact.',
      },
      {
        question: 'Does this tool score my title with AI?',
        answer:
          'No. It runs transparent, rule-based checks for character count, capitalization, punctuation repetition, whitespace, and front-loaded clarity so you stay in full creative control.',
      },
    ],
    relatedSlugs: ['title-comparison', 'thumbnail-preview-studio', 'thumbnail-readability-checker'],
  },
  {
    id: 'title-comparison',
    slug: 'title-comparison',
    path: '/tools/title-comparison',
    name: 'Title Comparison',
    shortName: 'Title Compare',
    category: 'Title Tools',
    tagline: 'Compare up to three video title drafts side by side for length, clarity, and mobile fit.',
    cardSummary: 'Compare character counts, truncation previews, and clarity notes for up to three titles.',
    metaTitle: 'YouTube Title Comparison Tool – CreatorClick',
    metaDescription:
      'Compare up to three YouTube video titles side by side. Check character counts, word counts, mobile truncation previews, and copy your favorite draft.',
    introAnswer:
      'Title Comparison displays up to three YouTube title drafts side by side with exact character counts, remaining characters under the 100-character limit, mobile and desktop preview framing, and simple rule-based readability observations.',
    steps: [
      {
        title: 'Write up to three title variations',
        detail: 'Paste your headline options into Titles A, B, and C. Empty slots stay out of your way until you fill them.',
      },
      {
        title: 'Compare lengths and mobile framing',
        detail: 'Use the aligned comparison table and visual bar indicators to see which variation keeps its strongest idea intact before truncation.',
      },
      {
        title: 'Copy the draft you want to use',
        detail: 'Review the plain-English readability notes for each option and copy your selected title directly to the clipboard.',
      },
    ],
    limitationsNote:
      'This tool does not rank titles with arbitrary numerical scores or predict audience clicks. Pair your final shortlist with your thumbnail inside Thumbnail Preview Studio before publishing.',
    faqs: [
      {
        question: 'Why compare multiple YouTube titles before publishing?',
        answer:
          'Drafting three distinct angles helps you spot filler words, avoid repeating what is already written on your thumbnail, and ensure the core topic fits comfortably on mobile screens.',
      },
      {
        question: 'Can I copy one title without losing the others?',
        answer:
          'Yes. Each title card includes its own Copy button and Clear button, plus a single Clear All button at the top when you want to start fresh.',
      },
      {
        question: 'Do hashtags count toward the 100-character limit?',
        answer:
          'Yes. Every letter, space, symbol, emoji, and hashtag added to the title field counts toward YouTube’s 100-character maximum.',
      },
    ],
    relatedSlugs: ['youtube-title-checker', 'thumbnail-preview-studio', 'thumbnail-comparison'],
  },
  {
    id: 'readability-checker',
    slug: 'thumbnail-readability-checker',
    path: '/tools/thumbnail-readability-checker',
    name: 'Thumbnail Readability Checker',
    shortName: 'Readability Checker',
    category: 'Thumbnail Tools',
    tagline: 'Test how legible your thumbnail remains at small feed sizes, grayscale, and distance blur.',
    cardSummary: 'Inspect reduced-size previews, squint tests, and local luminance contrast balance.',
    metaTitle: 'YouTube Thumbnail Readability Checker – CreatorClick',
    metaDescription:
      'Test YouTube thumbnail legibility at 320px, 168px, and 120px sizes with grayscale and blur checks plus local browser-based luminance and contrast analysis.',
    introAnswer:
      'Thumbnail Readability Checker displays your thumbnail at realistic small feed sizes (320×180, 168×94, and 120×68 pixels) alongside grayscale and blur tests, plus local pixel sampling for brightness, contrast spread, and tonal balance.',
    steps: [
      {
        title: 'Upload your thumbnail design',
        detail: 'Select a JPG, PNG, or WebP image. All visual scaling and pixel luminance sampling execute locally inside your browser.',
      },
      {
        title: 'Run small-size and squint tests',
        detail: 'Look at the 168px and 120px previews and toggle Grayscale or Light Blur to spot cluttered backgrounds or low-contrast text that fades when shrunk.',
      },
      {
        title: 'Read the tonal balance guidance',
        detail: 'Review practical notes based on overall brightness, dark/bright pixel distribution, and contrast spread to decide if foreground elements need clearer separation.',
      },
    ],
    limitationsNote:
      'Pixel contrast and brightness metrics reflect global image properties and cannot understand text spelling, faces, emotional storytelling, or viewer engagement. Use these checks strictly as practical visibility references.',
    faqs: [
      {
        question: 'Why test a YouTube thumbnail in grayscale?',
        answer:
          'Removing color reveals whether your foreground subject and headline rely solely on hue to stand out. Strong luminance separation helps a thumbnail remain legible on small screens and bright daylight displays.',
      },
      {
        question: 'What sizes does YouTube commonly display thumbnails at?',
        answer:
          'Home and search cards on desktop often render near 320–360 pixels wide, while suggested sidebar videos drop to around 168 pixels wide and compact mobile strips can shrink near 120 pixels wide.',
      },
      {
        question: 'Does a high contrast reading guarantee more views?',
        answer:
          'No. Readability only helps viewers understand what your image shows quickly. Topic relevance, storytelling, title clarity, and video quality matter far more for long-term performance.',
      },
    ],
    relatedSlugs: ['thumbnail-preview-studio', 'thumbnail-size-checker', 'thumbnail-comparison'],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
