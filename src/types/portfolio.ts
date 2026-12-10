export interface StageItem {
  id: string;
  stageNumber: number;
  title: string;
  subtitle: string;
  year?: string;
  category: string;
  role?: string;
  /** Primary looping ambient video for this stage */
  videoUrl: string;
  /** Fallback poster image if video is loading or unsupported */
  posterUrl?: string;
  /** Full short film YouTube link */
  youtubeUrl?: string;
  /** Google Drive link */
  driveUrl?: string;
  /** Instagram Reel or post link */
  instagramUrl?: string;
  /** Detailed description or director log */
  description?: string;
  /** Tools/credits used */
  credits?: {
    camera?: string;
    edit?: string;
    color?: string;
    sound?: string;
    client?: string;
  };
}

export interface PortfolioConfig {
  creatorName: string;
  titles: string[];
  tagline: string;
  aboutText: string;
  email: string;
  phone?: string;
  location?: string;
  socials: {
    instagram?: string;
    youtube?: string;
    vimeo?: string;
    linkedin?: string;
    x?: string;
  };
}
