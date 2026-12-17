
import { useState } from "react";
import type { Course } from "../types/Course";
import CourseWheel from "./CourseWheel";

import "../styles/Calendar.css";

interface CalendarProps {
    courses?: Course[];
    onCourseClick?: (course: Course) => void;
}

function Calendar({
    courses = [],
    onCourseClick
}: CalendarProps) {

    const today = new Date();

    const [currentDate, setCurrentDate] = useState(new Date());

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

    function changeMonth(amount: number) {
        setCurrentDate(new Date(year, month + amount, 1));
    }

    function formatDate(date: Date) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const d = String(date.getDate()).padStart(2, "0");

        return `${y}-${m}-${d}`;
    }

    return (
        <div className="calendar">

            <div className="calendar-header">

                <button
                    type="button"
                    onClick={() => changeMonth(-1)}
                >
                    &lt;
                </button>

                <h2>{year} 年 {month + 1} 月</h2>

                <button
                    type="button"
                    onClick={() => changeMonth(1)}
                >
                    &gt;
                </button>

            </div>

            <div className="calendar-grid">

                {weekdays.map((day) => (
                    <div
                        className="calendar-weekday"
                        key={day}
                    >
                        {day}
                    </div>
                ))}

                {Array.from({ length: firstDay }, (_, i) => (
                    <div key={`empty-${i}`} />
                ))}

                {Array.from({ length: totalDays }, (_, i) => {

                    const day = i + 1;
                    const date = new Date(year, month, day);
                    const dateString = formatDate(date);

                    const isToday =
                        date.toDateString() === today.toDateString();

                    const dailyCourses = courses
                        .filter((course) => course.date === dateString)
                        .sort((a, b) =>
                            a.startTime.localeCompare(b.startTime)
                        );

                    const className = `calendar-day ${
                        isToday ? "today" : ""
                    }`;

                    const content = (
                        <>
                            <span className="calendar-day-number">
                                {day}
                            </span>

                            {dailyCourses.length > 0 && (
                                <span className="calendar-course-dots">

                                    {dailyCourses.map((course, index) => (
                                        <span
                                            key={course.id}
                                            className={`calendar-course-dot color-${
                                                (index % 7) + 1
                                            }`}
                                        />
                                    ))}

                                </span>
                            )}
                        </>
                    );

                    // 多堂課程：使用環形選單
                    if (dailyCourses.length > 0) {
                        return (
                            <CourseWheel
                                key={dateString}
                                courses={dailyCourses}
                                className={className}
                                onCourseClick={onCourseClick}
                            >
                                {content}
                            </CourseWheel>
                        );
                    }

                    // 沒有課程或只有一堂課
                    return (
                        <button
                            type="button"
                            key={dateString}
                            className={className}
                            onClick={() => {
                                if (dailyCourses.length === 1) {
                                    onCourseClick?.(dailyCourses[0]);
                                }
                            }}
                        >
                            {content}
                        </button>
                    );
                })}

            </div>

        </div>
    );
}

export default Calendar;
