export const FPS = 30;
export const DURATION_IN_SECONDS = 60;
export const DURATION_IN_FRAMES = FPS * DURATION_IN_SECONDS; // 1800

export interface SubtitleItem {
  id: number;
  startSec: number;
  endSec: number;
  zh: string;
  en: string;
  darkBg?: boolean;
}

export const SUBTITLES: SubtitleItem[] = [
  {
    id: 1,
    startSec: 0.3,
    endSec: 3.4,
    zh: '你已经足够努力，为什么还是不敢买单？',
    en: 'You have worked hard enough—why do you still hesitate to pay?',
  },
  {
    id: 2,
    startSec: 3.6,
    endSec: 6.4,
    zh: '深夜的清单里，你把喜欢一个个划掉。',
    en: 'On a midnight list, you cross out what you love, one by one.',
    darkBg: true,
  },
  {
    id: 3,
    startSec: 6.6,
    endSec: 9.4,
    zh: '入秋的草木会收拢枝叶，把养分留给根部。',
    en: 'Autumn trees shed their leaves to keep warmth in their roots.',
  },
  {
    id: 4,
    startSec: 9.6,
    endSec: 12.4,
    zh: '街头的霓虹暗了，平价货架前却站满了人。',
    en: 'Neon lights dim on the avenue, while quiet crowds gather at value shelves.',
  },
  {
    id: 5,
    startSec: 12.6,
    endSec: 14.3,
    zh: '所以，我们到底是在变穷——',
    en: 'So, are we really growing poorer—',
  },
  {
    id: 6,
    startSec: 14.4,
    endSec: 16.58,
    zh: '还是终于开始问自己：什么才算「够用」？',
    en: 'or finally asking ourselves: what does “enough” truly mean?',
  },
  // 16.4s - 20.2s: Breath + Climax drop at 17.0s (no bottom subtitle so anchor word owns the frame)
  {
    id: 7,
    startSec: 20.4,
    endSec: 24.4,
    zh: '这并非第一次发生——1991 年，东京骤停。',
    en: 'This is not the first time—in 1991, Tokyo came to a sudden halt.',
  },
  {
    id: 8,
    startSec: 24.6,
    endSec: 28.8,
    zh: '浮华退潮，素朴的无印良品走进了寻常人家。',
    en: 'As extravagance receded, plain essentials entered ordinary homes.',
  },
  {
    id: 9,
    startSec: 29.1,
    endSec: 33.4,
    zh: '经济学把这叫做「预防性储蓄」。',
    en: 'Economists call this “precautionary saving.”',
  },
  {
    id: 10,
    startSec: 33.6,
    endSec: 38.4,
    zh: '当明天的风向不明，人们本能地先筑起堤坝。',
    en: 'When tomorrow’s wind is uncertain, we instinctively build a levee.',
  },
  {
    id: 11,
    startSec: 38.6,
    endSec: 43.8,
    zh: '你砍掉的不是生活，而是昂贵的溢价。',
    en: 'What you cut away is not life itself, but the costly premium attached to it.',
  },
  {
    id: 12,
    startSec: 44.1,
    endSec: 48.8,
    zh: '喧嚣褪去后，留下的每一样都真正属于你。',
    en: 'Once the noise fades, everything that remains truly belongs to you.',
  },
  {
    id: 13,
    startSec: 49.1,
    endSec: 54.2,
    zh: '原来「够用」不是退让——',
    en: 'It turns out “enough” is never a retreat—',
  },
  {
    id: 14,
    startSec: 54.4,
    endSec: 58.6,
    zh: '而是你终于不再为别人的眼光买单。',
    en: 'it is the moment you stop paying for someone else’s gaze.',
  },
];

export const PALETTE = {
  paper: '#F3EDE0',
  paperWarm: '#EBE2D0',
  darkInkBg: '#191613',
  nightBg: '#23201C',
  ink: '#1F1C18',
  inkSoft: '#4E473E',
  inkFaint: '#9A9080',
  vermilion: '#9E4735',
  gold: '#B38748',
  lightText: '#F2ECE1',
};

export const FONT_SERIF =
  '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif';
export const FONT_EN = 'Georgia, "Times New Roman", serif';
