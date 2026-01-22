
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type LearningStyle = 'Visual' | 'Practical' | 'Theoretical' | 'Story-driven';

export interface UserProfile {
  name: string;
  goal: string;
  level: DifficultyLevel;
  learningStyle: LearningStyle;
  onboarded: boolean;
  xp: number;
  badges: string[];
  preferredLanguage?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Module {
  id: string;
  title: string;
  content: string;
  quiz: QuizQuestion[];
  completed: boolean;
  score?: number;
  xpEarned?: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  modules: Module[];
  createdAt: string;
}

export interface LearningState {
  user: UserProfile;
  courses: Course[];
  activeCourseId: string | null;
}

export interface GameMission {
  type: 'scenario' | 'match' | 'sequence';
  question: string;
  options: string[];
  correctAnswer: number | string;
  feedback: string;
  xpReward: number;
}
