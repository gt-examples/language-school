"use client";

import { T, Num, Currency } from "gt-next";
import { useGT } from "gt-next/client";
import Link from "next/link";
import { useState, useMemo } from "react";
import { courses, type Language, type Level } from "@/data/courses";
import { Branch, Plural } from "gt-next";

const languages: Language[] = ["Spanish", "French", "Japanese", "Mandarin", "English"];
const levels: Level[] = ["beginner", "intermediate", "advanced"];
type SortKey = "price-asc" | "price-desc" | "rating" | "duration";

const languageColors: Record<string, string> = {
  Spanish: "#DC2626",
  French: "#2563EB",
  Japanese: "#7C3AED",
  Mandarin: "#D97706",
  English: "#059669",
};

export default function CourseCatalog() {
  const gt = useGT();
  const [selectedLanguages, setSelectedLanguages] = useState<Set<Language>>(new Set());
  const [selectedLevels, setSelectedLevels] = useState<Set<Level>>(new Set());
  const [sortBy, setSortBy] = useState<SortKey>("rating");
  const [showFilters, setShowFilters] = useState(false);

  const toggleLanguage = (lang: Language) => {
    setSelectedLanguages((prev) => {
      const next = new Set(prev);
      next.has(lang) ? next.delete(lang) : next.add(lang);
      return next;
    });
  };

  const toggleLevel = (level: Level) => {
    setSelectedLevels((prev) => {
      const next = new Set(prev);
      next.has(level) ? next.delete(level) : next.add(level);
      return next;
    });
  };

  const filtered = useMemo(() => {
    let result = courses;
    if (selectedLanguages.size > 0) {
      result = result.filter((c) => selectedLanguages.has(c.language));
    }
    if (selectedLevels.size > 0) {
      result = result.filter((c) => selectedLevels.has(c.level));
    }
    switch (sortBy) {
      case "price-asc":
        return [...result].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...result].sort((a, b) => b.price - a.price);
      case "rating":
        return [...result].sort((a, b) => b.rating - a.rating);
      case "duration":
        return [...result].sort((a, b) => a.duration - b.duration);
      default:
        return result;
    }
  }, [selectedLanguages, selectedLevels, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <T>
        <h1 className="text-3xl font-bold mb-2">Course Catalog</h1>
        <p className="text-[#1B2A4A]/60 mb-8">
          Find the perfect course for your language learning goals
        </p>
      </T>

      {/* Mobile filter toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="md:hidden mb-4 px-4 py-2 bg-[#1B2A4A] text-white rounded-lg text-sm"
      >
        <T>{showFilters ? "Hide Filters" : "Show Filters"}</T>
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filter sidebar */}
        <aside className={`${showFilters ? "block" : "hidden"} md:block w-full md:w-64 shrink-0`}>
          <div className="bg-white rounded-lg border border-[#1B2A4A]/5 p-5 sticky top-24">
            <T>
              <h3 className="font-semibold mb-3">Language</h3>
            </T>
            <div className="space-y-2 mb-6">
              {languages.map((lang) => (
                <label key={lang} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedLanguages.has(lang)}
                    onChange={() => toggleLanguage(lang)}
                    className="rounded border-[#1B2A4A]/20 accent-[#D4A843]"
                  />
                  <T>{lang}</T>
                </label>
              ))}
            </div>

            <T>
              <h3 className="font-semibold mb-3">Level</h3>
            </T>
            <div className="space-y-2 mb-6">
              {levels.map((level) => (
                <label key={level} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedLevels.has(level)}
                    onChange={() => toggleLevel(level)}
                    className="rounded border-[#1B2A4A]/20 accent-[#D4A843]"
                  />
                  <T>
                    <Branch
                      branch={level}
                      beginner={<>Beginner</>}
                      intermediate={<>Intermediate</>}
                      advanced={<>Advanced</>}
                    />
                  </T>
                </label>
              ))}
            </div>

            <T><h3 className="font-semibold mb-3">Sort By</h3></T>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="w-full text-sm border border-[#1B2A4A]/10 rounded-lg px-3 py-2 bg-white"
            >
              <option value="rating">{gt("Highest Rated")}</option>
              <option value="price-asc">{gt("Price: Low to High")}</option>
              <option value="price-desc">{gt("Price: High to Low")}</option>
              <option value="duration">{gt("Shortest Duration")}</option>
            </select>
          </div>
        </aside>

        {/* Course grid */}
        <div className="flex-1">
          <div className="mb-4 text-sm text-[#1B2A4A]/50">
            <T>
              <Plural
                n={filtered.length}
                singular={<><Num>{filtered.length}</Num> course found</>}
                plural={<><Num>{filtered.length}</Num> courses found</>}
              />
            </T>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.id}`}
                className="bg-white rounded-lg shadow-sm border border-[#1B2A4A]/5 hover:shadow-md transition-shadow overflow-hidden group"
              >
                <div className="h-1.5" style={{ backgroundColor: languageColors[course.language] }} />
                <div className="p-5">
                  <T>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium uppercase tracking-wide" style={{ color: languageColors[course.language] }}>
                        {course.language}
                      </span>
                      <Branch
                        branch={course.status}
                        open={<span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Open</span>}
                        full={<span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Full</span>}
                        upcoming={<span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Upcoming</span>}
                      />
                    </div>
                    <h3 className="font-semibold mb-1 group-hover:text-[#D4A843] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs text-[#1B2A4A]/50 mb-3 line-clamp-2">
                      {course.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-[#1B2A4A]/50 mb-3">
                      <Branch
                        branch={course.level}
                        beginner={<span className="bg-green-50 text-green-700 px-2 py-0.5 rounded">Beginner</span>}
                        intermediate={<span className="bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded">Intermediate</span>}
                        advanced={<span className="bg-red-50 text-red-700 px-2 py-0.5 rounded">Advanced</span>}
                      />
                      <span><Num>{course.duration}</Num> weeks</span>
                      <span><Num>{course.totalLessons}</Num> lessons</span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-[#1B2A4A]/5">
                      <span className="font-bold text-[#D4A843]">
                        <Currency currency="USD">{course.price}</Currency>
                      </span>
                      <div className="flex items-center gap-1 text-xs">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="#D4A843">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span><Num>{course.rating}</Num></span>
                        <span className="text-[#1B2A4A]/40">
                          (<Plural
                            n={course.reviewCount}
                            singular={<><Num>{course.reviewCount}</Num> review</>}
                            plural={<><Num>{course.reviewCount}</Num> reviews</>}
                          />)
                        </span>
                      </div>
                    </div>
                  </T>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
