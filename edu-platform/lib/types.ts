// TypeScript types for the application

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: 'student' | 'teacher' | 'admin';
  photoURL?: string;
  createdAt: Date;
  enrolledCourses?: string[]; // Array of course IDs
}

export interface Course {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  thumbnail: string;
  instructorId: string;
  instructorName: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string; // e.g., "10 hours"
  lessonsCount: number;
  studentsCount: number;
  rating: number;
  price: number;
  category: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  published: boolean;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  videoUrl: string; // YouTube URL or Firebase Storage URL
  duration: string; // e.g., "15:30"
  order: number;
  resources?: Resource[];
  quizId?: string;
  createdAt: Date;
}

export interface Resource {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'video' | 'link';
  url: string;
  size?: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: Date;
  progress: number; // 0-100
  completedLessons: string[]; // Array of lesson IDs
  lastAccessedAt: Date;
  certificateIssued: boolean;
}

export interface Quiz {
  id: string;
  lessonId: string;
  courseId: string;
  title: {
    en: string;
    ar: string;
  };
  questions: QuizQuestion[];
  passingScore: number; // Percentage
  createdAt: Date;
}

export interface QuizQuestion {
  id: string;
  question: {
    en: string;
    ar: string;
  };
  options: {
    en: string[];
    ar: string[];
  };
  correctAnswer: number; // Index of correct option
  explanation?: {
    en: string;
    ar: string;
  };
}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  courseId: string;
  lessonId: string;
  answers: number[]; // Array of selected option indices
  score: number; // Percentage
  passed: boolean;
  attemptedAt: Date;
}

export interface Progress {
  id: string;
  userId: string;
  courseId: string;
  lessonId: string;
  completed: boolean;
  watchedDuration: number; // in seconds
  lastWatchedAt: Date;
}
