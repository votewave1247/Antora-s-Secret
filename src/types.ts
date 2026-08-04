export enum AppStep {
  PASSWORD = 'PASSWORD',
  CAMERA = 'CAMERA',
  STICKER_STUDIO = 'STICKER_STUDIO',
  HOME = 'HOME',
}

export type HomeTab = 'messages' | 'cat' | 'games' | 'wishes' | 'stickers';

export interface StickerItem {
  id: string;
  type: 'boy_kiss' | 'boy_heart' | 'cat_happy' | 'cat_demanding' | 'kiss_mark' | 'love_text' | 'heart_bubble';
  src?: string;
  text?: string;
  x: number; // percentage (0 - 100)
  y: number; // percentage (0 - 100)
  scale: number;
  rotation: number;
  flipX?: boolean;
}

export interface PresetComposition {
  id: string;
  name: string;
  description: string;
  stickers: Omit<StickerItem, 'id'>[];
}

export interface LoveNote {
  id: string;
  category: 'romantic' | 'future' | 'appreciation';
  text: string;
  author: string;
  isFavorite?: boolean;
}

export interface CatQuote {
  id: string;
  mood: 'mischievously_sweet' | 'demanding' | 'purring' | 'sleepy' | 'dramatic';
  quote: string;
  action: string;
}

export interface WouldYouRatherItem {
  id: string;
  optionA: string;
  optionB: string;
  rahatChoiceHint?: string;
}

export interface CuteQuestion {
  id: string;
  question: string;
  context: string;
  options?: string[];
}

export interface LoveChallenge {
  id: string;
  title: string;
  task: string;
  reward: string;
}

export interface FutureWish {
  id: string;
  title: string;
  description: string;
  category: 'travel' | 'activity' | 'cozy' | 'dream';
  timeframe?: string;
  isFavorite?: boolean;
}

