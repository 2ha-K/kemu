
import { useState } from "react";

import type { Course } from "../../types/Course";
import type { EnrollmentStatus } from "../../types/Enrollment";

import Calendar from "../../components/Calendar";
import CourseDetail from "../../components/CourseDetail";
import "../../styles/StudentDashboard.css";

type StudentSection = "courses" | "homework" | "history";

function StudentDashboard() {

    const [activeSection, setActiveSection] =
        useState<StudentSection>("courses");

    // ==================== 課程資料 ====================

    const [courses] = useState<Course[]>([
        {
            id: "1",
            title: "Python 物件導向",
            image: null,
            teacher: "Kevin",
            date: "2026-12-23",
            startTime: "14:00",
            endTime: "16:00",
            price: 800,
            capacity: 5,
            description: "學習 Python 的 Class、Object 與繼承。",
            homework: "建立一個 Student Class。"
        },
        {
            id: "2",
            title: "Java 基礎程式設計",
            image: null,
            teacher: "Kevin",
            date: "2026-12-25",
            startTime: "10:00",
            endTime: "12:00",
            price: 1000,
            capacity: 3,
            description: "學習 Java 的基礎語法與方法。",
            homework: "完成 Java 方法練習。"
        },
        {
            id: "3",
            title: "APCS 演算法",
            image: null,
            teacher: "Kevin",
            date: "2026-12-28",
            startTime: "15:00",
            endTime: "17:00",
            price: 1200,
            capacity: 5,
            description: "學習 BFS 與 DFS 演算法。",
            homework: ""
        }
    ]);

    // ==================== 選取課程 ====================

    const [selectedCourse, setSelectedCourse] =
        useState<Course | null>(null);

    // ==================== 報名狀態 ====================

    const [enrollmentStatuses, setEnrollmentStatuses] =
        useState<Record<string, EnrollmentStatus>>({
            "1": "approved",
            "2": "pending"
        });

    // ==================== 報名課程 ====================

    function handleEnroll(courseId: string) {

        setEnrollmentStatuses((previous) => ({
            ...previous,
            [courseId]: "pending"
        }));

    }

    // ==================== 畫面 ====================

    return (
        <main>

            <div className="student-dashboard">
                <header className="student-dashboard-header">
                    <p className="student-dashboard-eyebrow">學習空間</p>
                    <h1>學生學習系統</h1>
                    <p>查看課程安排與作業內容</p>
                </header>

                <section className="student-calendar-section">
                    <Calendar
                        courses={courses}
                        onCourseClick={setSelectedCourse}
                    />
                </section>

                <nav className="student-dashboard-tabs" aria-label="學生功能">
                    <button
                        type="button"
                        aria-pressed={activeSection === "courses"}
                        onClick={() => setActiveSection("courses")}
                    >
                        我的課程
                    </button>
                    <button
                        type="button"
                        aria-pressed={activeSection === "homework"}
                        onClick={() => setActiveSection("homework")}
                    >
                        我的作業
                    </button>
                    <button
                        type="button"
                        aria-pressed={activeSection === "history"}
                        onClick={() => setActiveSection("history")}
                    >
                        學習紀錄
                    </button>
                </nav>

                {activeSection === "courses" && (
                    <section className="student-dashboard-section">
                        <div className="student-section-heading">
                            <div>
                                <h2>我的課程</h2>
                                <p>已加入的課程與申請狀態</p>
                            </div>
                        </div>
                        <div className="student-table-wrap">
                            <table className="student-table">
                                <thead>
                                    <tr>
                                        <th>課程名稱</th>
                                        <th>上課時間</th>
                                        <th>申請狀態</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {courses.map((course) => (
                                        <tr key={course.id}>
                                            <td>{course.title}</td>
                                            <td>{course.date}　{course.startTime}–{course.endTime}</td>
                                            <td>
                                                <span className={`student-status ${enrollmentStatuses[course.id] ?? "none"}`}>
                                                    {enrollmentStatuses[course.id] === "approved"
                                                        ? "已核准"
                                                        : enrollmentStatuses[course.id] === "pending"
                                                            ? "審核中"
                                                            : "尚未申請"}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {activeSection === "homework" && (
                    <section className="student-dashboard-section">
                        <div className="student-section-heading">
                            <div>
                                <h2>我的作業</h2>
                                <p>各課程的作業說明</p>
                            </div>
                        </div>
                        <div className="student-homework-list">
                            <div className="student-table-wrap">
                                <table className="student-table">
                                    <thead><tr><th>課程名稱</th><th>作業說明</th></tr></thead>
                                    <tbody>
                                        {courses.filter((course) => course.homework.trim()).map((course) => (
                                            <tr key={course.id}>
                                                <td>{course.title}</td>
                                                <td className="student-homework-description">{course.homework}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <p className="student-coming-soon">作業繳交與其他功能，敬請期待新功能。</p>
                    </section>
                )}

                {activeSection === "history" && (
                    <section className="student-dashboard-section student-placeholder">
                        <h2>學習紀錄</h2>
                        <p>學習紀錄功能，敬請期待新功能。</p>
                    </section>
                )}
            </div>

            {/* 課程詳情 */}

            {selectedCourse && (

                <CourseDetail
                    currentCourse={selectedCourse}
                    onClose={() => setSelectedCourse(null)}
                    role="student"
                    enrollmentStatus={
                        enrollmentStatuses[selectedCourse.id] ?? null
                    }
                    onEnroll={handleEnroll}
                />

            )}

        </main>
    );
}

export default StudentDashboard;
