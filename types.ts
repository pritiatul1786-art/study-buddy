export type Tab = 'home' | 'courses' | 'chat' | 'quiz' | 'progress';

export interface Topic {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string; // Placeholder for iframe or video source
  description: string;
  completed: boolean;
}

export interface Chapter {
  id: string;
  title: string;
  topics: Topic[];
}

export interface Course {
  id: string;
  title: string;
  type: 'NCERT' | 'Pearson';
  subject: 'Math' | 'Science' | 'Physics' | 'Chemistry' | 'English' | 'Social Science';
  chapters: Chapter[];
  thumbnail: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index
  explanation: string;
}