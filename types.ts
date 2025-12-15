export enum Occasion {
  PERSONAL = 'Personal/Casual',
  NATIONAL = 'National Event',
  ROYAL = 'Royal/Formal',
  VIRAL = 'TikTok/Viral',
  ROMANTIC = 'Romantic/Wedding'
}

export enum Genre {
  POP = 'Pop',
  ROCK = 'Rock',
  HIPHOP = 'Hip Hop',
  EDM = 'EDM/Electronic',
  RNB = 'R&B',
  CLASSICAL = 'Classical',
  LOFI = 'Lo-Fi',
  TRADITIONAL_THAI = 'Traditional Thai Fusion'
}

export interface SongParams {
  topic: string;
  genre: Genre;
  mood: string;
  occasion: Occasion;
  language: string;
  customContext?: string; // From URL or pasted text
}

export interface GeneratedSection {
  type: 'Verse' | 'Chorus' | 'Bridge' | 'Outro' | 'Intro';
  content: string;
}

export interface GeneratedSong {
  title: string;
  stylePrompt: string; // The optimized string for Suno
  lyrics: GeneratedSection[];
  explanation: string; // Why this style works
}

export interface WebContentResult {
  summary: string;
  themes: string[];
}
