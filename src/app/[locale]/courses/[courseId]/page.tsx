"use client";

import { T, Num, Currency, DateTime, Branch, Plural } from "gt-next";
import { useGT } from "gt-next/client";
import Link from "next/link";
import { useState, use } from "react";
import { courses } from "@/data/courses";
import { instructors } from "@/data/instructors";
import { weeklySchedule, dayNames } from "@/data/schedule";

type Tab = "syllabus" | "instructor" | "schedule" | "reviews";

export default function CourseDetail({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const gt = useGT();
  const course = courses.find((c) => c.id === courseId);
  const [activeTab, setActiveTab] = useState<Tab>("syllabus");
  const [showEnrollModal, setShowEnrollModal] = useState(false);

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <T>
          <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
          <p className="text-[#1B2A4A]/60 mb-6">The course you are looking for does not exist.</p>
        </T>
        <Link href="/courses" className="text-[#D4A843] underline"><T>Back to Catalog</T></Link>
      </div>
    );
  }

  const instructor = instructors.find((i) => i.id === course.instructorId);
  const courseSchedule = weeklySchedule.filter((s) => s.courseId === course.id);

  const tabs: { key: Tab; label: string }[] = [
    { key: "syllabus", label: gt("Syllabus") },
    { key: "instructor", label: gt("Instructor") },
    { key: "schedule", label: gt("Schedule") },
    { key: "reviews", label: gt("Reviews") },
  ];

  const languageColors: Record<string, string> = {
    Spanish: "#DC2626",
    French: "#2563EB",
    Japanese: "#7C3AED",
    Mandarin: "#D97706",
    English: "#059669",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-[#1B2A4A]/50">
        <Link href="/courses" className="hover:text-[#D4A843]"><T>Courses</T></Link>
        <span className="mx-2">/</span>
        <T><span>{course.title}</span></T>
      </div>

      {/* Course Header */}
      <div className="bg-white rounded-lg border border-[#1B2A4A]/5 p-6 md:p-8 mb-8">
        <T>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex-1">
              <span className="text-sm font-medium uppercase tracking-wide" style={{ color: languageColors[course.language] }}>
                {course.language}
              </span>
              <h1 className="text-3xl font-bold mt-1 mb-3">{course.title}</h1>
              <p className="text-[#1B2A4A]/70 mb-4">{course.description}</p>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <Branch
                  branch={course.level}
                  beginner={<span className="bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium">Beginner</span>}
                  intermediate={<span className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full font-medium">Intermediate</span>}
                  advanced={<span className="bg-red-50 text-red-700 px-3 py-1 rounded-full font-medium">Advanced</span>}
                />
                <span className="text-[#1B2A4A]/50"><Num>{course.duration}</Num> weeks</span>
                <span className="text-[#1B2A4A]/50"><Num>{course.totalLessons}</Num> lessons</span>
                <span className="flex items-center gap-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#D4A843">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <Num>{course.rating}</Num>
                  <span className="text-[#1B2A4A]/40">
                    (<Plural
                      n={course.reviewCount}
                      singular={<><Num>{course.reviewCount}</Num> review</>}
                      plural={<><Num>{course.reviewCount}</Num> reviews</>}
                    />)
                  </span>
                </span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-3xl font-bold text-[#D4A843]">
                <Currency currency="USD">{course.price}</Currency>
              </p>
              <Branch
                branch={course.status}
                open={<p className="text-sm text-green-600 mt-1">Enrollment Open</p>}
                full={<p className="text-sm text-red-600 mt-1">Currently Full</p>}
                upcoming={<p className="text-sm text-blue-600 mt-1">Coming Soon</p>}
              />
            </div>
          </div>
        </T>
        <button
          onClick={() => setShowEnrollModal(true)}
          className="mt-6 bg-[#D4A843] text-[#1B2A4A] font-semibold px-8 py-3 rounded-lg hover:bg-[#C49A3A] transition-colors"
        >
          <T>Enroll Now</T>
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#1B2A4A]/10 mb-6 overflow-x-auto">
        <div className="flex gap-0 min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? "border-[#D4A843] text-[#D4A843]"
                  : "border-transparent text-[#1B2A4A]/50 hover:text-[#1B2A4A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg border border-[#1B2A4A]/5 p-6 md:p-8">
        {activeTab === "syllabus" && (
          <div>
            <T><h2 className="text-xl font-bold mb-6">Week-by-Week Syllabus</h2></T>
            <div className="space-y-4">
              {course.syllabus.map((week) => (
                <div key={week.week} className="border-l-4 border-[#D4A843] pl-4 py-2">
                  <T>
                    <div className="flex items-baseline gap-3">
                      <span className="text-sm font-medium text-[#D4A843]">Week <Num>{week.week}</Num></span>
                      <h3 className="font-semibold">{week.topic}</h3>
                    </div>
                    <p className="text-sm text-[#1B2A4A]/60 mt-1">{week.description}</p>
                  </T>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "instructor" && instructor && (
          <div>
            <T>
              <h2 className="text-xl font-bold mb-6">Meet Your Instructor</h2>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-20 h-20 rounded-full bg-[#1B2A4A]/10 flex items-center justify-center text-2xl font-bold text-[#1B2A4A]/30 shrink-0">
                  {instructor.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{instructor.name}</h3>
                  <p className="text-sm text-[#D4A843] mb-3">{instructor.title}</p>
                  <p className="text-[#1B2A4A]/70 mb-4">{instructor.bio}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-[#1B2A4A]/40">Experience</p>
                      <p className="font-medium">
                        <Plural
                          n={instructor.yearsExperience}
                          singular={<><Num>{instructor.yearsExperience}</Num> year</>}
                          plural={<><Num>{instructor.yearsExperience}</Num> years</>}
                        />
                      </p>
                    </div>
                    <div>
                      <p className="text-[#1B2A4A]/40">Students Taught</p>
                      <p className="font-medium"><Num>{instructor.studentsTaught}</Num>+</p>
                    </div>
                    <div>
                      <p className="text-[#1B2A4A]/40">Languages</p>
                      <p className="font-medium">{instructor.languages.join(", ")}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-[#1B2A4A]/40 text-sm mb-1">Qualifications</p>
                    <ul className="list-disc list-inside text-sm text-[#1B2A4A]/70 space-y-1">
                      {instructor.qualifications.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </T>
          </div>
        )}

        {activeTab === "schedule" && (
          <div>
            <T><h2 className="text-xl font-bold mb-6">Available Class Times</h2></T>
            {courseSchedule.length === 0 ? (
              <T><p className="text-[#1B2A4A]/50">No scheduled classes at this time. Check back soon.</p></T>
            ) : (
              <div className="space-y-3">
                {courseSchedule.map((slot) => (
                  <div key={slot.id} className="flex items-center gap-4 p-4 bg-[#F8F6F1] rounded-lg">
                    <T>
                      <div className="flex-1">
                        <p className="font-medium">{dayNames[slot.day]}</p>
                        <p className="text-sm text-[#1B2A4A]/50">
                          <DateTime options={{ hour: "numeric", minute: "2-digit" }}>
                            {new Date(2026, 0, 5 + slot.day, slot.startHour, 0)}
                          </DateTime>
                          {" - "}
                          <DateTime options={{ hour: "numeric", minute: "2-digit" }}>
                            {new Date(2026, 0, 5 + slot.day, slot.startHour + slot.duration, (slot.duration % 1) * 60)}
                          </DateTime>
                        </p>
                      </div>
                      <div className="text-sm text-right">
                        <p className="text-[#1B2A4A]/70">{slot.instructor}</p>
                        <p className="text-[#1B2A4A]/40">{slot.room}</p>
                      </div>
                    </T>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "reviews" && (
          <div>
            <T>
              <h2 className="text-xl font-bold mb-6">Student Reviews</h2>
            </T>
            <div className="space-y-4">
              {course.reviews.map((review, i) => (
                <div key={i} className="border-b border-[#1B2A4A]/5 pb-4 last:border-0">
                  <T>
                    <div className="flex items-center gap-1 mb-2 text-[#D4A843]">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm text-[#1B2A4A]/80 mb-2">&quot;{review.text}&quot;</p>
                    <p className="text-xs text-[#1B2A4A]/40">{review.name} — {review.country}</p>
                  </T>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Enrollment Modal */}
      {showEnrollModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowEnrollModal(false)}>
          <div className="bg-white rounded-xl p-6 md:p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <T>
              <h2 className="text-xl font-bold mb-2">Enroll in {course.title}</h2>
              <p className="text-sm text-[#1B2A4A]/60 mb-6">Fill in your details to reserve your spot</p>
            </T>
            <form onSubmit={(e) => { e.preventDefault(); setShowEnrollModal(false); }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1"><T>Full Name</T></label>
                  <input type="text" className="w-full border border-[#1B2A4A]/10 rounded-lg px-3 py-2 text-sm" placeholder={gt("Enter your full name")} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1"><T>Email Address</T></label>
                  <input type="email" className="w-full border border-[#1B2A4A]/10 rounded-lg px-3 py-2 text-sm" placeholder={gt("Enter your email")} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1"><T>Preferred Schedule</T></label>
                  <select className="w-full border border-[#1B2A4A]/10 rounded-lg px-3 py-2 text-sm bg-white">
                    <option>{gt("Morning (9AM - 12PM)")}</option>
                    <option>{gt("Afternoon (1PM - 5PM)")}</option>
                    <option>{gt("Evening (6PM - 9PM)")}</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button type="submit" className="flex-1 bg-[#D4A843] text-[#1B2A4A] font-semibold py-2.5 rounded-lg hover:bg-[#C49A3A] transition-colors">
                  <T>Confirm Enrollment</T>
                </button>
                <button type="button" onClick={() => setShowEnrollModal(false)} className="px-4 py-2.5 border border-[#1B2A4A]/10 rounded-lg text-sm hover:bg-[#F8F6F1] transition-colors">
                  <T>Cancel</T>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
