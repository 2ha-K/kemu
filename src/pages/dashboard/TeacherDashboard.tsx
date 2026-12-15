import { useState } from "react";

import Calendar from "../../components/Calendar";
import AddCourse from "../../components/AddCourse";
import CourseDetail from "../../components/CourseDetail";

function TeacherDashboard() {
    const [showAddCourse, setShowAddCourse] = useState(false);
    const [showCourseDetail, setShowCourseDetail] = useState(false);

    return (
        <main>
            <h1>教師版面</h1>

            <section>
                <h2>課程管理</h2>

                <button onClick={() => setShowAddCourse(true)}>
                    ＋ 新增課程
                </button>

                <Calendar
                    onCourseClick={() => setShowCourseDetail(true)}
                />
            </section>

            <section>
                <h2>學生清單 / 營收版面</h2>
            </section>

            {showAddCourse && (
                <AddCourse
                    onClose={() => setShowAddCourse(false)}
                />
            )}

            {showCourseDetail && (
                <CourseDetail
                    onClose={() => setShowCourseDetail(false)}
                />
            )}
        </main>
    );
}

export default TeacherDashboard;