// Firestore API helpers
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  addDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import type { User, Course, Lesson, Enrollment, Quiz, QuizAttempt, Progress } from './types';

// ============= USER OPERATIONS =============

export const createUser = async (uid: string, userData: Omit<User, 'uid' | 'createdAt'>) => {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, {
    ...userData,
    uid,
    createdAt: Timestamp.now(),
  });
};

export const getUser = async (uid: string): Promise<User | null> => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    const data = userSnap.data();
    return {
      ...data,
      createdAt: data.createdAt.toDate(),
    } as User;
  }
  return null;
};

export const updateUser = async (uid: string, updates: Partial<User>) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, updates);
};

// ============= COURSE OPERATIONS =============

export const getCourses = async (published = true): Promise<Course[]> => {
  const coursesRef = collection(db, 'courses');
  const q = published 
    ? query(coursesRef, where('published', '==', true), orderBy('createdAt', 'desc'))
    : query(coursesRef, orderBy('createdAt', 'desc'));
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt.toDate(),
    updatedAt: doc.data().updatedAt.toDate(),
  })) as Course[];
};

export const getCourse = async (courseId: string): Promise<Course | null> => {
  const courseRef = doc(db, 'courses', courseId);
  const courseSnap = await getDoc(courseRef);
  
  if (courseSnap.exists()) {
    const data = courseSnap.data();
    return {
      id: courseSnap.id,
      ...data,
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate(),
    } as Course;
  }
  return null;
};

export const createCourse = async (courseData: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>) => {
  const coursesRef = collection(db, 'courses');
  const docRef = await addDoc(coursesRef, {
    ...courseData,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
  return docRef.id;
};

export const updateCourse = async (courseId: string, updates: Partial<Course>) => {
  const courseRef = doc(db, 'courses', courseId);
  await updateDoc(courseRef, {
    ...updates,
    updatedAt: Timestamp.now(),
  });
};

// ============= LESSON OPERATIONS =============

export const getLessons = async (courseId: string): Promise<Lesson[]> => {
  const lessonsRef = collection(db, 'lessons');
  const q = query(lessonsRef, where('courseId', '==', courseId), orderBy('order', 'asc'));
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt.toDate(),
  })) as Lesson[];
};

export const getLesson = async (lessonId: string): Promise<Lesson | null> => {
  const lessonRef = doc(db, 'lessons', lessonId);
  const lessonSnap = await getDoc(lessonRef);
  
  if (lessonSnap.exists()) {
    const data = lessonSnap.data();
    return {
      id: lessonSnap.id,
      ...data,
      createdAt: data.createdAt.toDate(),
    } as Lesson;
  }
  return null;
};

// ============= ENROLLMENT OPERATIONS =============

export const enrollInCourse = async (userId: string, courseId: string) => {
  const enrollmentRef = doc(db, 'enrollments', `${userId}_${courseId}`);
  await setDoc(enrollmentRef, {
    userId,
    courseId,
    enrolledAt: Timestamp.now(),
    progress: 0,
    completedLessons: [],
    lastAccessedAt: Timestamp.now(),
    certificateIssued: false,
  });
  
  // Update user's enrolled courses
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  if (userSnap.exists()) {
    const enrolledCourses = userSnap.data().enrolledCourses || [];
    await updateDoc(userRef, {
      enrolledCourses: [...enrolledCourses, courseId],
    });
  }
  
  // Increment course students count
  const courseRef = doc(db, 'courses', courseId);
  const courseSnap = await getDoc(courseRef);
  if (courseSnap.exists()) {
    await updateDoc(courseRef, {
      studentsCount: (courseSnap.data().studentsCount || 0) + 1,
    });
  }
};

export const getEnrollment = async (userId: string, courseId: string): Promise<Enrollment | null> => {
  const enrollmentRef = doc(db, 'enrollments', `${userId}_${courseId}`);
  const enrollmentSnap = await getDoc(enrollmentRef);
  
  if (enrollmentSnap.exists()) {
    const data = enrollmentSnap.data();
    return {
      id: enrollmentSnap.id,
      ...data,
      enrolledAt: data.enrolledAt.toDate(),
      lastAccessedAt: data.lastAccessedAt.toDate(),
    } as Enrollment;
  }
  return null;
};

export const getUserEnrollments = async (userId: string): Promise<Enrollment[]> => {
  const enrollmentsRef = collection(db, 'enrollments');
  const q = query(enrollmentsRef, where('userId', '==', userId), orderBy('lastAccessedAt', 'desc'));
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    enrolledAt: doc.data().enrolledAt.toDate(),
    lastAccessedAt: doc.data().lastAccessedAt.toDate(),
  })) as Enrollment[];
};

export const updateEnrollmentProgress = async (
  userId: string,
  courseId: string,
  lessonId: string,
  totalLessons: number
) => {
  const enrollmentRef = doc(db, 'enrollments', `${userId}_${courseId}`);
  const enrollmentSnap = await getDoc(enrollmentRef);
  
  if (enrollmentSnap.exists()) {
    const completedLessons = enrollmentSnap.data().completedLessons || [];
    if (!completedLessons.includes(lessonId)) {
      completedLessons.push(lessonId);
      const progress = Math.round((completedLessons.length / totalLessons) * 100);
      
      await updateDoc(enrollmentRef, {
        completedLessons,
        progress,
        lastAccessedAt: Timestamp.now(),
      });
    }
  }
};

// ============= QUIZ OPERATIONS =============

export const getQuiz = async (quizId: string): Promise<Quiz | null> => {
  const quizRef = doc(db, 'quizzes', quizId);
  const quizSnap = await getDoc(quizRef);
  
  if (quizSnap.exists()) {
    const data = quizSnap.data();
    return {
      id: quizSnap.id,
      ...data,
      createdAt: data.createdAt.toDate(),
    } as Quiz;
  }
  return null;
};

export const submitQuizAttempt = async (attemptData: Omit<QuizAttempt, 'id' | 'attemptedAt'>) => {
  const attemptsRef = collection(db, 'quizAttempts');
  await addDoc(attemptsRef, {
    ...attemptData,
    attemptedAt: Timestamp.now(),
  });
};

export const getUserQuizAttempts = async (userId: string, quizId: string): Promise<QuizAttempt[]> => {
  const attemptsRef = collection(db, 'quizAttempts');
  const q = query(
    attemptsRef,
    where('userId', '==', userId),
    where('quizId', '==', quizId),
    orderBy('attemptedAt', 'desc')
  );
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
    attemptedAt: doc.data().attemptedAt.toDate(),
  })) as QuizAttempt[];
};

// ============= PROGRESS TRACKING =============

export const updateProgress = async (
  userId: string,
  courseId: string,
  lessonId: string,
  watchedDuration: number,
  completed: boolean
) => {
  const progressRef = doc(db, 'progress', `${userId}_${lessonId}`);
  await setDoc(progressRef, {
    userId,
    courseId,
    lessonId,
    completed,
    watchedDuration,
    lastWatchedAt: Timestamp.now(),
  }, { merge: true });
};

export const getLessonProgress = async (userId: string, lessonId: string): Promise<Progress | null> => {
  const progressRef = doc(db, 'progress', `${userId}_${lessonId}`);
  const progressSnap = await getDoc(progressRef);
  
  if (progressSnap.exists()) {
    const data = progressSnap.data();
    return {
      id: progressSnap.id,
      ...data,
      lastWatchedAt: data.lastWatchedAt.toDate(),
    } as Progress;
  }
  return null;
};
