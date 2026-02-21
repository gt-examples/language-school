"use client";

import { T, Num, DateTime, Currency } from "gt-next";
import { useGT } from "gt-next/client";
import { useState } from "react";
import { weeklySchedule, dayNames, languageColors } from "@/data/schedule";
import { courses } from "@/data/courses";
import Link from "next/link";

type ViewMode = "week" | "day";
const hours = Array.from({ length: 13 }, (_, i) => i + 8); // 8-20

export default function SchedulePage() {
  const gt = useGT();
  const [viewMode, setViewMode] = useState<ViewMode>("week");
  const [selectedDay, setSelectedDay] = useState(0);
  const [activeSlot, setActiveSlot] = useState<string | null>(null);

  const translatedDays = dayNames.map((d) => gt(d));

  const visibleDays = viewMode === "week" ? [0, 1, 2, 3, 4, 5, 6] : [selectedDay];

  const getSlotForCell = (day: number, hour: number) => {
    return weeklySchedule.find(
      (s) => s.day === day && hour >= s.startHour && hour < s.startHour + s.duration
    );
  };

  const isSlotStart = (day: number, hour: number) => {
    return weeklySchedule.some((s) => s.day === day && s.startHour === hour);
  };

  const getSlotSpan = (slot: typeof weeklySchedule[0]) => {
    return Math.ceil(slot.duration);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <T>
            <h1 className="text-3xl font-bold">Weekly Schedule</h1>
            <p className="text-[#1B2A4A]/60 mt-1">Browse available classes throughout the week</p>
          </T>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("week")}
            className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors ${
              viewMode === "week" ? "bg-[#1B2A4A] text-white" : "bg-white border border-[#1B2A4A]/10 text-[#1B2A4A]/70 hover:bg-[#1B2A4A]/5"
            }`}
          >
            <T>Week View</T>
          </button>
          <button
            onClick={() => setViewMode("day")}
            className={`px-4 py-2 text-sm rounded-lg font-medium transition-colors ${
              viewMode === "day" ? "bg-[#1B2A4A] text-white" : "bg-white border border-[#1B2A4A]/10 text-[#1B2A4A]/70 hover:bg-[#1B2A4A]/5"
            }`}
          >
            <T>Day View</T>
          </button>
        </div>
      </div>

      {/* Day selector for day view */}
      {viewMode === "day" && (
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {dayNames.map((_, i) => (
            <button
              key={i}
              onClick={() => setSelectedDay(i)}
              className={`px-4 py-2 text-sm rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedDay === i ? "bg-[#D4A843] text-[#1B2A4A]" : "bg-white border border-[#1B2A4A]/10 text-[#1B2A4A]/70"
              }`}
            >
              {translatedDays[i]}
            </button>
          ))}
        </div>
      )}

      {/* Language Legend */}
      <div className="flex flex-wrap gap-4 mb-6">
        {Object.entries(languageColors).map(([lang, color]) => (
          <div key={lang} className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} />
            <T><span>{lang}</span></T>
          </div>
        ))}
      </div>

      {/* Timetable Grid */}
      <div className="bg-white rounded-lg border border-[#1B2A4A]/5 overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Header */}
          <div className={`grid border-b border-[#1B2A4A]/10 ${viewMode === "week" ? "grid-cols-8" : "grid-cols-2"}`}>
            <div className="p-3 text-xs font-medium text-[#1B2A4A]/40 border-r border-[#1B2A4A]/5">
              <T>Time</T>
            </div>
            {visibleDays.map((d) => (
              <div key={d} className="p-3 text-sm font-semibold text-center border-r border-[#1B2A4A]/5 last:border-r-0">
                {translatedDays[d]}
              </div>
            ))}
          </div>

          {/* Time rows */}
          {hours.map((hour) => (
            <div
              key={hour}
              className={`grid border-b border-[#1B2A4A]/5 last:border-b-0 ${viewMode === "week" ? "grid-cols-8" : "grid-cols-2"}`}
            >
              <div className="p-2 text-xs text-[#1B2A4A]/40 border-r border-[#1B2A4A]/5 flex items-start justify-end pr-3">
                <DateTime options={{ hour: "numeric", minute: "2-digit" }}>
                  {new Date(2026, 0, 5, hour, 0)}
                </DateTime>
              </div>
              {visibleDays.map((day) => {
                const slot = getSlotForCell(day, hour);
                const isStart = isSlotStart(day, hour);

                if (slot && !isStart) {
                  return <div key={day} className="border-r border-[#1B2A4A]/5 last:border-r-0" />;
                }

                if (slot && isStart) {
                  const course = courses.find((c) => c.id === slot.courseId);
                  const color = course ? languageColors[course.language] || "#6B7280" : "#6B7280";
                  const span = getSlotSpan(slot);

                  return (
                    <div
                      key={day}
                      className="border-r border-[#1B2A4A]/5 last:border-r-0 p-1 relative"
                    >
                      <button
                        onClick={() => setActiveSlot(activeSlot === slot.id ? null : slot.id)}
                        className="w-full text-left rounded-md p-2 text-white text-xs cursor-pointer hover:opacity-90 transition-opacity"
                        style={{
                          backgroundColor: color,
                          minHeight: `${span * 2.5}rem`,
                        }}
                      >
                        <p className="font-medium truncate">{course?.title}</p>
                        {viewMode === "day" && (
                          <p className="opacity-80 mt-0.5">{slot.instructor}</p>
                        )}
                      </button>

                      {/* Popover */}
                      {activeSlot === slot.id && course && (
                        <div className="absolute z-20 top-full left-1 mt-1 bg-white rounded-lg shadow-lg border border-[#1B2A4A]/10 p-4 w-56">
                          <T>
                            <h4 className="font-semibold text-sm mb-1">{course.title}</h4>
                            <p className="text-xs text-[#1B2A4A]/50 mb-2">{slot.instructor} — {slot.room}</p>
                            <p className="text-xs text-[#1B2A4A]/50 mb-2">
                              <DateTime options={{ hour: "numeric", minute: "2-digit" }}>
                                {new Date(2026, 0, 5 + slot.day, slot.startHour, 0)}
                              </DateTime>
                              {" - "}
                              <DateTime options={{ hour: "numeric", minute: "2-digit" }}>
                                {new Date(2026, 0, 5 + slot.day, slot.startHour + slot.duration, (slot.duration % 1) * 60)}
                              </DateTime>
                            </p>
                            <p className="text-xs text-[#1B2A4A]/50 mb-3">
                              <Num>{course.duration}</Num> weeks — <Currency currency="USD">{course.price}</Currency>
                            </p>
                          </T>
                          <Link
                            href={`/courses/${course.id}`}
                            className="text-xs text-[#D4A843] font-medium hover:underline"
                          >
                            <T>View Course Details</T>
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                return <div key={day} className="border-r border-[#1B2A4A]/5 last:border-r-0 min-h-10" />;
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
