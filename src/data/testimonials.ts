export interface Testimonial {
  name: string;
  country: string;
  course: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "James K.",
    country: "United States",
    course: "Spanish for Beginners",
    text: "I went from knowing zero Spanish to having basic conversations in just two months. The structured curriculum and patient instructors made all the difference.",
    rating: 5,
  },
  {
    name: "Sakura M.",
    country: "Japan",
    course: "French Essentials",
    text: "The pronunciation drills were incredibly helpful. Pierre's teaching style made French grammar feel intuitive rather than intimidating.",
    rating: 5,
  },
  {
    name: "Hans W.",
    country: "Germany",
    course: "Japanese for Beginners",
    text: "Learning Japanese always seemed impossible until I found this school. The systematic approach to kanji and the supportive community kept me motivated throughout.",
    rating: 5,
  },
  {
    name: "Priya R.",
    country: "India",
    course: "Advanced Mandarin",
    text: "The business Mandarin module was exactly what I needed for my career. The mock presentations gave me real confidence for my international meetings.",
    rating: 5,
  },
  {
    name: "Sophie L.",
    country: "France",
    course: "Intermediate Spanish Conversation",
    text: "After struggling with self-study for years, this course finally helped me break through the intermediate plateau. The conversation practice is exceptional.",
    rating: 4,
  },
  {
    name: "Carlos D.",
    country: "Brazil",
    course: "English for Global Communication",
    text: "This course transformed my ability to communicate with international clients. The practical scenarios were directly applicable to my daily work.",
    rating: 5,
  },
  {
    name: "Anna P.",
    country: "Poland",
    course: "Advanced French Literature",
    text: "Reading Camus in the original French was a dream come true. This course challenged me intellectually while improving my language skills.",
    rating: 5,
  },
  {
    name: "Youssef A.",
    country: "Morocco",
    course: "Spanish for Beginners",
    text: "The online format works perfectly. I could attend classes around my work schedule and still make consistent progress every week.",
    rating: 4,
  },
];
