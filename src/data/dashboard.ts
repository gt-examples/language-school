export interface EnrolledCourse {
  courseId: string;
  title: string;
  language: string;
  progress: number; // 0-100
  completedLessons: number;
  totalLessons: number;
  nextClassDate: Date;
}

export interface Certificate {
  courseTitle: string;
  completedDate: Date;
  grade: string;
}

export const enrolledCourses: EnrolledCourse[] = [
  {
    courseId: "spanish-beginner",
    title: "Spanish for Beginners",
    language: "Spanish",
    progress: 75,
    completedLessons: 18,
    totalLessons: 24,
    nextClassDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
  },
  {
    courseId: "japanese-beginner",
    title: "Japanese for Beginners",
    language: "Japanese",
    progress: 40,
    completedLessons: 12,
    totalLessons: 30,
    nextClassDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  },
  {
    courseId: "french-beginner",
    title: "French Essentials",
    language: "French",
    progress: 12,
    completedLessons: 3,
    totalLessons: 24,
    nextClassDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  },
];

export const certificates: Certificate[] = [
  {
    courseTitle: "English for Global Communication",
    completedDate: new Date("2025-09-15"),
    grade: "A",
  },
  {
    courseTitle: "Mandarin Chinese Foundations",
    completedDate: new Date("2025-06-20"),
    grade: "A-",
  },
];

export const dashboardStats = {
  learningStreak: 14,
  totalHoursStudied: 187,
  coursesCompleted: 2,
  coursesInProgress: 3,
};
