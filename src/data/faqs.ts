export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Are all CreatorClick tools completely free to use?',
    answer:
      'Yes. All six YouTube thumbnail and title tools are free with no subscription, trial period, or paid tier required. You do not need to create an account or verify an email address.',
  },
  {
    question: 'Are my uploaded thumbnails sent to any external server?',
    answer:
      'No. Every image tool runs directly inside your web browser using standard HTML5 File, Image, and Canvas APIs. Your thumbnail files never leave your computer or phone.',
  },
  {
    question: 'What are the recommended YouTube thumbnail dimensions?',
    answer:
      'YouTube recommends 1280×720 pixels with a 16:9 aspect ratio and a minimum width of 640 pixels. Files must stay under 2 MB in standard JPG, PNG, or WebP formats.',
  },
  {
    question: 'Does CreatorClick predict click-through rate (CTR) or views?',
    answer:
      'No. CreatorClick focuses on objective, verifiable checks—pixel dimensions, aspect ratios, file sizes, character counts, truncation previews, small-size legibility, and basic brightness contrast. No tool outside YouTube Studio can reliably forecast viewer clicks.',
  },
  {
    question: 'How many characters should a YouTube video title have?',
    answer:
      'YouTube allows up to 100 characters total, including spaces and punctuation. However, mobile feeds often truncate titles around 50 to 60 characters, so placing your main topic near the beginning helps viewers read the full idea immediately.',
  },
  {
    question: 'Can I use CreatorClick on my phone or tablet?',
    answer:
      'Yes. All pages and interactive tools are built responsively for desktop, tablet, and mobile browsers with touch-friendly upload controls and readable layouts.',
  },
];
