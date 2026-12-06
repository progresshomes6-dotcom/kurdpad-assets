export interface ThemeTokens {
  background: string;
  keyBg: string;
  keyPressed: string;
  actionKeyBg: string;
  text: string;
  subText: string;
  accent: string;
  border: string;
  look?: string;
  anim?: string;
}

export type ThemeCategory =
  | 'All'
  | 'Cultural'
  | 'Gaming & Neon'
  | 'iOS & Material'
  | 'Dark'
  | 'Light';

export interface ThemeRecord {
  id: string;
  name: string;
  category: Exclude<ThemeCategory, 'All'>;
  isDark: boolean;
  look: string;
  path: string;
  tokens: ThemeTokens;
}

export interface BackgroundRecord {
  id: string;
  filename: string;
  name: string;
  path: string;
  bytes: number;
}

export type StickerCategory =
  | 'All'
  | 'Kurd'
  | 'Newroz'
  | 'Eid'
  | 'Family'
  | 'Greetings'
  | 'Football';

export interface StickerRecord {
  filename: string;
  name: string;
  category: Exclude<StickerCategory, 'All'>;
  path: string;
}

export interface AssetCatalog {
  version: number;
  counts: {
    themes: number;
    backgrounds: number;
    stickers: number;
  };
  themes: ThemeRecord[];
  backgrounds: BackgroundRecord[];
  stickers: StickerRecord[];
}

export type KeyboardLayoutId = 'sorani' | 'kurmanji' | 'english';

export type SuggestionStyleId =
  | 'default'
  | 'first-colored'
  | 'gradient'
  | 'outlined'
  | 'underline'
  | 'kurdistan-ribbon'
  | 'floating-cards'
  | 'neon-glow'
  | 'split-pill'
  | 'minimal-dot'
  | 'glass-blur'
  | 'citadel-gold';

export interface SuggestionStyleDef {
  id: SuggestionStyleId;
  kuName: string;
  enName: string;
  isSpecial?: boolean;
}
