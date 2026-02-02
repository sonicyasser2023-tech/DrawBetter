
export interface User {
  id: string;
  name: string;
  avatar: string;
  level: number;
  xp: number;
  bio: string;
  links: string[];
}

export interface DrawingFeedback {
  score: number;
  comment: string;
  errors: string[];
  advice: string[];
  isAiGenerated?: boolean;
  confidence?: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  completed: boolean;
}

export enum View {
  HOME = 'HOME',
  RATE = 'RATE',
  ADVICE = 'ADVICE',
  DETECTOR = 'DETECTOR',
  TASKS = 'TASKS',
  LEADERBOARD = 'LEADERBOARD',
  PROFILE = 'PROFILE'
}
