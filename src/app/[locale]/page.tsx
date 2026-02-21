import { T, Num, Currency } from "gt-next";
import Link from "next/link";
import { courses } from "@/data/courses";
import { testimonials } from "@/data/testimonials";

const featuredCourses = courses.slice(0, 4);

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1B2A4A] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <T>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Master Any Language with Expert Guidance
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
              Join thousands of students worldwide learning Spanish, French, Japanese, Mandarin, and English with our certified instructors and proven curriculum.
            </p>
          </T>
          <Link
            href="/courses"
            className="inline-block bg-[#D4A843] text-[#1B2A4A] font-semibold px-8 py-3 rounded-lg hover:bg-[#C49A3A] transition-colors"
          >
            <T>Browse Courses</T>
          </Link>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-[#1B2A4A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <T>
              <div>
                <p className="text-3xl font-bold text-[#D4A843]"><Num>{3200}</Num>+</p>
                <p className="text-sm text-[#1B2A4A]/60">Students Enrolled</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#D4A843]"><Num>{5}</Num></p>
                <p className="text-sm text-[#1B2A4A]/60">Languages Offered</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#D4A843]"><Num>{12}</Num></p>
                <p className="text-sm text-[#1B2A4A]/60">Courses Available</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#D4A843]"><Num>{98}</Num>%</p>
                <p className="text-sm text-[#1B2A4A]/60">Satisfaction Rate</p>
              </div>
            </T>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <T>
          <h2 className="text-3xl font-bold text-center mb-2">Featured Courses</h2>
          <p className="text-[#1B2A4A]/60 text-center mb-10">Start your language journey with our most popular programs</p>
        </T>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="bg-white rounded-lg shadow-sm border border-[#1B2A4A]/5 hover:shadow-md transition-shadow overflow-hidden group"
            >
              <div className="h-2" style={{ backgroundColor: getLanguageColor(course.language) }} />
              <div className="p-5">
                <T>
                  <span className="text-xs font-medium uppercase tracking-wide" style={{ color: getLanguageColor(course.language) }}>
                    {course.language}
                  </span>
                  <h3 className="font-semibold mt-1 mb-2 group-hover:text-[#D4A843] transition-colors">
                    {course.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[#1B2A4A]/50 mb-3">
                    <span className="bg-[#1B2A4A]/5 px-2 py-0.5 rounded">{course.level}</span>
                    <span><Num>{course.duration}</Num> weeks</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#D4A843]">
                      <Currency currency="USD">{course.price}</Currency>
                    </span>
                    <span className="text-xs text-[#1B2A4A]/50">
                      <Num>{course.rating}</Num> / 5
                    </span>
                  </div>
                </T>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/courses"
            className="inline-block border-2 border-[#1B2A4A] text-[#1B2A4A] font-semibold px-6 py-2 rounded-lg hover:bg-[#1B2A4A] hover:text-white transition-colors"
          >
            <T>View All Courses</T>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <T>
            <h2 className="text-3xl font-bold text-center mb-2">What Our Students Say</h2>
            <p className="text-[#1B2A4A]/60 text-center mb-10">Hear from learners who transformed their language skills</p>
          </T>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <div key={i} className="bg-[#F8F6F1] rounded-lg p-6 border border-[#1B2A4A]/5">
                <T>
                  <div className="flex items-center gap-1 mb-3 text-[#D4A843]">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-[#1B2A4A]/80 mb-4 italic">
                    &quot;{t.text}&quot;
                  </p>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-[#1B2A4A]/50">{t.country} — {t.course}</p>
                  </div>
                </T>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function getLanguageColor(lang: string): string {
  const colors: Record<string, string> = {
    Spanish: "#DC2626",
    French: "#2563EB",
    Japanese: "#7C3AED",
    Mandarin: "#D97706",
    English: "#059669",
  };
  return colors[lang] || "#6B7280";
}
