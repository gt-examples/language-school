export interface TimeSlot {
  id: string;
  courseId: string;
  day: number; // 0=Monday, 6=Sunday
  startHour: number; // 8-20
  duration: number; // hours
  instructor: string;
  room: string;
}

export const weeklySchedule: TimeSlot[] = [
  // Monday
  { id: "mon-9-sp-b", courseId: "spanish-beginner", day: 0, startHour: 9, duration: 1, instructor: "Maria Gonzalez", room: "Room A1" },
  { id: "mon-11-fr-b", courseId: "french-beginner", day: 0, startHour: 11, duration: 1, instructor: "Pierre Dubois", room: "Room B2" },
  { id: "mon-14-jp-b", courseId: "japanese-beginner", day: 0, startHour: 14, duration: 1.5, instructor: "Yuki Tanaka", room: "Room C1" },
  { id: "mon-16-mn-b", courseId: "mandarin-beginner", day: 0, startHour: 16, duration: 1, instructor: "Chen Wei", room: "Room D1" },
  { id: "mon-18-en-b", courseId: "english-beginner", day: 0, startHour: 18, duration: 1, instructor: "Pierre Dubois", room: "Room A2" },

  // Tuesday
  { id: "tue-9-sp-i", courseId: "spanish-intermediate", day: 1, startHour: 9, duration: 1.5, instructor: "Maria Gonzalez", room: "Room A1" },
  { id: "tue-11-mn-a", courseId: "mandarin-advanced", day: 1, startHour: 11, duration: 1.5, instructor: "Chen Wei", room: "Room D1" },
  { id: "tue-14-fr-a", courseId: "french-advanced", day: 1, startHour: 14, duration: 1.5, instructor: "Pierre Dubois", room: "Room B1" },
  { id: "tue-17-jp-i", courseId: "japanese-intermediate", day: 1, startHour: 17, duration: 1.5, instructor: "Yuki Tanaka", room: "Room C1" },

  // Wednesday
  { id: "wed-9-sp-b", courseId: "spanish-beginner", day: 2, startHour: 9, duration: 1, instructor: "Maria Gonzalez", room: "Room A1" },
  { id: "wed-11-fr-b", courseId: "french-beginner", day: 2, startHour: 11, duration: 1, instructor: "Pierre Dubois", room: "Room B2" },
  { id: "wed-13-en-a", courseId: "english-advanced", day: 2, startHour: 13, duration: 1.5, instructor: "Pierre Dubois", room: "Room A2" },
  { id: "wed-15-jp-b", courseId: "japanese-beginner", day: 2, startHour: 15, duration: 1.5, instructor: "Yuki Tanaka", room: "Room C1" },
  { id: "wed-18-mn-b", courseId: "mandarin-beginner", day: 2, startHour: 18, duration: 1, instructor: "Chen Wei", room: "Room D1" },

  // Thursday
  { id: "thu-9-sp-a", courseId: "spanish-advanced", day: 3, startHour: 9, duration: 1.5, instructor: "Maria Gonzalez", room: "Room A1" },
  { id: "thu-11-mn-a", courseId: "mandarin-advanced", day: 3, startHour: 11, duration: 1.5, instructor: "Chen Wei", room: "Room D1" },
  { id: "thu-14-jp-a", courseId: "japanese-advanced", day: 3, startHour: 14, duration: 1.5, instructor: "Yuki Tanaka", room: "Room C1" },
  { id: "thu-17-en-b", courseId: "english-beginner", day: 3, startHour: 17, duration: 1, instructor: "Pierre Dubois", room: "Room A2" },

  // Friday
  { id: "fri-9-sp-i", courseId: "spanish-intermediate", day: 4, startHour: 9, duration: 1.5, instructor: "Maria Gonzalez", room: "Room A1" },
  { id: "fri-11-fr-b", courseId: "french-beginner", day: 4, startHour: 11, duration: 1, instructor: "Pierre Dubois", room: "Room B2" },
  { id: "fri-14-mn-b", courseId: "mandarin-beginner", day: 4, startHour: 14, duration: 1, instructor: "Chen Wei", room: "Room D1" },
  { id: "fri-16-jp-i", courseId: "japanese-intermediate", day: 4, startHour: 16, duration: 1.5, instructor: "Yuki Tanaka", room: "Room C1" },
  { id: "fri-18-sp-b", courseId: "spanish-beginner", day: 4, startHour: 18, duration: 1, instructor: "Maria Gonzalez", room: "Room A2" },

  // Saturday
  { id: "sat-10-fr-a", courseId: "french-advanced", day: 5, startHour: 10, duration: 2, instructor: "Pierre Dubois", room: "Room B1" },
  { id: "sat-10-jp-b", courseId: "japanese-beginner", day: 5, startHour: 10, duration: 1.5, instructor: "Yuki Tanaka", room: "Room C1" },
  { id: "sat-13-sp-a", courseId: "spanish-advanced", day: 5, startHour: 13, duration: 1.5, instructor: "Maria Gonzalez", room: "Room A1" },
  { id: "sat-14-en-a", courseId: "english-advanced", day: 5, startHour: 14, duration: 1.5, instructor: "Pierre Dubois", room: "Room A2" },

  // Sunday
  { id: "sun-10-mn-a", courseId: "mandarin-advanced", day: 6, startHour: 10, duration: 1.5, instructor: "Chen Wei", room: "Room D1" },
  { id: "sun-13-jp-a", courseId: "japanese-advanced", day: 6, startHour: 13, duration: 1.5, instructor: "Yuki Tanaka", room: "Room C1" },
  { id: "sun-15-en-b", courseId: "english-beginner", day: 6, startHour: 15, duration: 1, instructor: "Pierre Dubois", room: "Room A2" },
];

export const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const languageColors: Record<string, string> = {
  Spanish: "#DC2626",
  French: "#2563EB",
  Japanese: "#7C3AED",
  Mandarin: "#D97706",
  English: "#059669",
};
