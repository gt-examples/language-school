import { T, Num, DateTime, Plural } from "gt-next";
import Link from "next/link";
import { enrolledCourses, certificates, dashboardStats } from "@/data/dashboard";

const languageColors: Record<string, string> = {
  Spanish: "#DC2626",
  French: "#2563EB",
  Japanese: "#7C3AED",
  Mandarin: "#D97706",
  English: "#059669",
};

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <T>
        <h1 className="text-3xl font-bold mb-2">Student Dashboard</h1>
        <p className="text-[#1B2A4A]/60 mb-8">Track your progress and manage your courses</p>
      </T>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-[#1B2A4A]/5 p-5">
          <T>
            <p className="text-sm text-[#1B2A4A]/50">Learning Streak</p>
            <p className="text-2xl font-bold text-[#D4A843] mt-1">
              <Plural
                n={dashboardStats.learningStreak}
                singular={<><Num>{dashboardStats.learningStreak}</Num> day</>}
                plural={<><Num>{dashboardStats.learningStreak}</Num> days</>}
              />
            </p>
          </T>
        </div>
        <div className="bg-white rounded-lg border border-[#1B2A4A]/5 p-5">
          <T>
            <p className="text-sm text-[#1B2A4A]/50">Hours Studied</p>
            <p className="text-2xl font-bold text-[#1B2A4A] mt-1">
              <Num>{dashboardStats.totalHoursStudied}</Num>
            </p>
          </T>
        </div>
        <div className="bg-white rounded-lg border border-[#1B2A4A]/5 p-5">
          <T>
            <p className="text-sm text-[#1B2A4A]/50">Completed</p>
            <p className="text-2xl font-bold text-[#1B2A4A] mt-1">
              <Plural
                n={dashboardStats.coursesCompleted}
                singular={<><Num>{dashboardStats.coursesCompleted}</Num> course</>}
                plural={<><Num>{dashboardStats.coursesCompleted}</Num> courses</>}
              />
            </p>
          </T>
        </div>
        <div className="bg-white rounded-lg border border-[#1B2A4A]/5 p-5">
          <T>
            <p className="text-sm text-[#1B2A4A]/50">In Progress</p>
            <p className="text-2xl font-bold text-[#1B2A4A] mt-1">
              <Plural
                n={dashboardStats.coursesInProgress}
                singular={<><Num>{dashboardStats.coursesInProgress}</Num> course</>}
                plural={<><Num>{dashboardStats.coursesInProgress}</Num> courses</>}
              />
            </p>
          </T>
        </div>
      </div>

      {/* Enrolled Courses */}
      <div className="bg-white rounded-lg border border-[#1B2A4A]/5 p-6 mb-8">
        <T><h2 className="text-xl font-bold mb-6">My Courses</h2></T>
        <div className="space-y-5">
          {enrolledCourses.map((course) => (
            <div key={course.courseId} className="border-b border-[#1B2A4A]/5 pb-5 last:border-0 last:pb-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                <div>
                  <Link
                    href={`/courses/${course.courseId}`}
                    className="font-semibold hover:text-[#D4A843] transition-colors"
                  >
                    <T>{course.title}</T>
                  </Link>
                  <T>
                    <p className="text-xs text-[#1B2A4A]/50 mt-0.5">
                      Next class: <DateTime>{course.nextClassDate}</DateTime>
                    </p>
                  </T>
                </div>
                <T>
                  <span className="text-sm text-[#1B2A4A]/50">
                    <Plural
                      n={course.completedLessons}
                      singular={<><Num>{course.completedLessons}</Num> lesson</>}
                      plural={<><Num>{course.completedLessons}</Num> lessons</>}
                    /> / <Num>{course.totalLessons}</Num>
                  </span>
                </T>
              </div>
              {/* Progress bar */}
              <div className="w-full bg-[#F8F6F1] rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${course.progress}%`,
                    backgroundColor: languageColors[course.language] || "#D4A843",
                  }}
                />
              </div>
              <T>
                <p className="text-xs text-[#1B2A4A]/40 mt-1 text-right">
                  <Num>{course.progress}</Num>% complete
                </p>
              </T>
            </div>
          ))}
        </div>
      </div>

      {/* Certificates */}
      <div className="bg-white rounded-lg border border-[#1B2A4A]/5 p-6">
        <T><h2 className="text-xl font-bold mb-6">Certificates</h2></T>
        {certificates.length === 0 ? (
          <T><p className="text-[#1B2A4A]/50">Complete a course to earn your first certificate.</p></T>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certificates.map((cert, i) => (
              <div key={i} className="border-2 border-[#D4A843]/30 rounded-lg p-5 bg-[#D4A843]/5">
                <T>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{cert.courseTitle}</p>
                      <p className="text-sm text-[#1B2A4A]/50 mt-1">
                        Completed: <DateTime>{cert.completedDate}</DateTime>
                      </p>
                      <p className="text-sm text-[#1B2A4A]/50">
                        Grade: {cert.grade}
                      </p>
                    </div>
                    <div className="text-[#D4A843]">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 15l-3 3v4l3-2 3 2v-4l-3-3z" />
                        <circle cx="12" cy="9" r="6" />
                      </svg>
                    </div>
                  </div>
                </T>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
