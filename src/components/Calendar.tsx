import { useState } from "react";
import "../styles/Calendar.css";

function Calendar() {
    const today = new Date();

    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

    function changeMonth(amount: number) {
        setCurrentDate(new Date(year, month + amount, 1));
    }

    return (
        <div className="calendar">
            <div className="calendar-header">
                <button onClick={() => changeMonth(-1)}>
                    &lt;
                </button>

                <h2>{year} 年 {month + 1} 月</h2>

                <button onClick={() => changeMonth(1)}>
                    &gt;
                </button>
            </div>

            <div className="calendar-grid">
                {weekdays.map((day) => (
                    <div className="calendar-weekday" key={day}>
                        {day}
                    </div>
                ))}

                {Array.from({ length: firstDay }, (_, i) => (
                    <div key={`empty-${i}`} />
                ))}

                {Array.from({ length: totalDays }, (_, i) => {
                    const day = i + 1;
                    const date = new Date(year, month, day);

                    const isToday =
                        date.toDateString() === today.toDateString();

                    const isSelected =
                        date.toDateString() === selectedDate?.toDateString();

                    return (
                        <button
                            key={day}
                            className={`calendar-day
                                ${isToday ? "today" : ""}
                                ${isSelected ? "selected" : ""}
                            `}
                            onClick={() => setSelectedDate(date)}
                        >
                            {day}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default Calendar;