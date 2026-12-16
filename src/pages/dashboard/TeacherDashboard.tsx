
import { useState } from "react";
import type { Course } from "../../types/Course";

import Calendar from "../../components/Calendar";
import AddCourse from "../../components/AddCourse";
import CourseDetail from "../../components/CourseDetail";

function TeacherDashboard() {

    const [showAddCourse, setShowAddCourse] = useState(false);

    const [courses, setCourses] = useState<Course[]>([
        {
            id: "1",
            title: "Python 物件導向",
            image: null,
            teacher: "Kevin",
            date: "2026-12-17",
            startTime: "14:00",
            endTime: "16:00",
            price: 1600,
            capacity: 1,
            description: "Python Class 與 Object",
            homework: "完成繼承練習"
        }
    ]);

    const [currentCourse, setCurrentCourse] =
        useState<Course | null>(null);

    // 接收 AddCourse 傳回的課程
    const handleAddCourse = (newCourse: Course) => {
        setCourses((prev) => [...prev, newCourse]);

        console.log("新增課程：", newCourse);
    };

    return (
        <main>

            <h1>教師版面</h1>

            <section>

                <h2>課程管理</h2>

                <button onClick={() => setShowAddCourse(true)}>
                    ＋ 新增課程
                </button>

                <Calendar
                    courses={courses}
                    onCourseClick={(course) => setCurrentCourse(course)}
                />

            </section>

            <section>
                <h2>學生清單 / 營收版面</h2>
            </section>

            {showAddCourse && (
                <AddCourse
                    onClose={() => setShowAddCourse(false)}
                    onAddCourse={handleAddCourse}
                />
            )}

            {currentCourse && (
                <CourseDetail
                    currentCourse={currentCourse}
                    onClose={() => setCurrentCourse(null)}
                />
            )}

        </main>
    );
}

export default TeacherDashboard;
