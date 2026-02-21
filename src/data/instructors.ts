export interface Instructor {
  id: string;
  name: string;
  title: string;
  languages: string[];
  qualifications: string[];
  bio: string;
  yearsExperience: number;
  studentsTaught: number;
}

export const instructors: Instructor[] = [
  {
    id: "maria",
    name: "Maria Gonzalez",
    title: "Senior Spanish Instructor",
    languages: ["Spanish", "English", "Portuguese"],
    qualifications: ["DELE Examiner Certification", "M.A. in Applied Linguistics", "Instituto Cervantes Accredited"],
    bio: "Maria has been teaching Spanish for over 15 years to students from around the world. Born in Madrid and educated at the University of Salamanca, she brings a deep understanding of both Peninsular and Latin American Spanish to her classes. Her teaching philosophy centers on immersive conversation from day one.",
    yearsExperience: 15,
    studentsTaught: 2400,
  },
  {
    id: "pierre",
    name: "Pierre Dubois",
    title: "French and English Language Expert",
    languages: ["French", "English", "Italian", "German"],
    qualifications: ["DALF C2 Certified", "Cambridge CELTA", "Ph.D. in Comparative Linguistics"],
    bio: "Pierre is a multilingual educator from Lyon, France, with expertise in both French and English instruction. His research on second language acquisition informs his practical, student-centered teaching approach. He believes in building confidence through structured practice and cultural immersion.",
    yearsExperience: 12,
    studentsTaught: 1800,
  },
  {
    id: "yuki",
    name: "Yuki Tanaka",
    title: "Japanese Language Specialist",
    languages: ["Japanese", "English", "Korean"],
    qualifications: ["JLPT N1 Examiner", "M.Ed. in Language Education", "Japan Foundation Certified Instructor"],
    bio: "Yuki has dedicated her career to making Japanese accessible to international learners. Originally from Tokyo, she developed her own systematic approach to teaching kanji and grammar that has helped hundreds of students pass the JLPT. She specializes in bridging the gap between textbook Japanese and real conversation.",
    yearsExperience: 10,
    studentsTaught: 1500,
  },
  {
    id: "chen",
    name: "Chen Wei",
    title: "Mandarin Chinese Instructor",
    languages: ["Mandarin", "English", "Cantonese"],
    qualifications: ["HSK Senior Examiner", "M.A. in Chinese as a Foreign Language", "Confucius Institute Certified"],
    bio: "Chen Wei brings a wealth of experience teaching Mandarin to non-native speakers. Raised in Beijing and trained at Beijing Language and Culture University, he excels at making tones and characters approachable for beginners while challenging advanced students with business and academic Chinese.",
    yearsExperience: 8,
    studentsTaught: 1200,
  },
];
