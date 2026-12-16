import { useState } from "react";
import type { Course } from "../types/Course";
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
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

    function changeMonth(amount: number) {
        setCurrentDate(new Date(year, month + amount, 1));
        setSelectedDate(null);
    }

    function formatDate(date: Date) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const d = String(date.getDate()).padStart(2, "0");

        return `${y}-${m}-${d}`;
    }

    const selectedCourses = courses
        .filter((course) => course.date === selectedDate)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));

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

                    return (
                        <button
                            type="button"
                            key={day}
                            className={`calendar-day ${
                                isToday ? "today" : ""
                            }`}
                            onClick={() => {
                                setSelectedDate(dateString);

                                if (dailyCourses.length === 1) {
                                    onCourseClick?.(dailyCourses[0]);
                                }
                            }}
                        >
                            <span className="calendar-day-number">
                                {day}
                            </span>

                            {dailyCourses.length > 0 && (
                                <div className="calendar-course-dots">
                                    {dailyCourses.map((course, index) => (
                                        <span
                                            key={course.id}
                                            className={`calendar-course-dot color-${
                                                (index % 7) + 1
                                            }`}
                                        />
                                    ))}
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {selectedCourses.length > 1 && (
                <div className="calendar-selected">
                    {selectedCourses.map((course) => (
                        <button
                            type="button"
                            key={course.id}
                            className="calendar-course-option"
                            onClick={() => onCourseClick?.(course)}
                        >
                            <span>{course.startTime}</span>
                            <span>{course.title}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Calendar;