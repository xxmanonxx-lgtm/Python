export interface VideoChapter {
  timestamp: string;
  title: string;
  description: string;
}

export interface ClientVideo {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  thumbnailTheme: string;
  speaker: string;
  speakerTitle: string;
  synopsis: string;
  category: string;
  forClientId: string;
  keyTakeaways: string[];
  chapters: VideoChapter[];
}

export type VideoMetadata = ClientVideo;

export interface ClientProfile {
  id: string;
  name: string;
  role: string;
  companyOrAffiliation: string;
  portfolioValue: number;
  riskTolerance: string;
  primaryObjective: string;
  investmentPolicySummary: string;
  avatarColor: string;
  customAssetNotes?: Record<string, string>;
  recommendedUniverseId?: string;
}
