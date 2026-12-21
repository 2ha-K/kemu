
import { useState } from "react";
import type { Course } from "../../types/Course";

import Calendar from "../../components/Calendar";
import AddCourse from "../../components/AddCourse";
import CourseDetail from "../../components/CourseDetail";

import EnrollmentList from "../../components/EnrollmentList";

import type {
    Enrollment,
    EnrollmentStatus
} from "../../types/Enrollment";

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
            description:
                "本堂課將介紹 Python 物件導向程式設計。\n\n" +
                "1. Class 與 Object\n" +
                "2. Constructor 與 self\n" +
                "3. Instance Variable 與 Class Variable\n" +
                "4. Inheritance 與 super()\n\n" +
                "課堂中將透過動物管理系統進行實作。",
            homework:
                "1. 建立 Animal Class。\n" +
                "2. 建立 Dog 與 Cat 子類別。\n" +
                "3. 使用 super() 初始化父類別。\n" +
                "4. 下次上課前提交 Python 檔案。"
        },
        {
            id: "2",
            title: "APCS 程式識讀",
            image: null,
            teacher: "Kevin",
            date: "2026-12-18",
            startTime: "10:00",
            endTime: "12:00",
            price: 1500,
            capacity: 3,
            description: "練習程式追蹤、迴圈、遞迴及輸出結果判斷。",
            homework: "完成 10 題 APCS 程式識讀練習。"
        },
        {
            id: "3",
            title: "Graph 基礎與 BFS",
            image: null,
            teacher: "Kevin",
            date: "2026-12-18",
            startTime: "14:00",
            endTime: "16:00",
            price: 1800,
            capacity: 2,
            description: "介紹 Graph、Adjacency List、Queue 與 BFS 最短路徑。",
            homework: "完成迷宮最短路徑問題。"
        },
        {
            id: "4",
            title: "DFS 與連通區域",
            image: null,
            teacher: "Kevin",
            date: "2026-12-18",
            startTime: "18:00",
            endTime: "20:00",
            price: 1800,
            capacity: 2,
            description: "透過 Grid 與 Graph 練習 DFS、遞迴及連通區域搜尋。",
            homework: "完成 Number of Islands。"
        },
        {
            id: "5",
            title: "高中數學：排列組合",
            image: null,
            teacher: "Emily",
            date: "2026-12-19",
            startTime: "09:00",
            endTime: "10:30",
            price: 1200,
            capacity: 4,
            description: "排列、組合、加法原理及乘法原理。",
            homework: "完成講義第 12 至 15 頁。"
        },
        {
            id: "6",
            title: "Python 基礎語法",
            image: null,
            teacher: "Kevin",
            date: "2026-12-20",
            startTime: "10:00",
            endTime: "11:00",
            price: 800,
            capacity: 5,
            description: "變數、資料型別、輸入與輸出。",
            homework: ""
        },
        {
            id: "7",
            title: "Python 條件判斷",
            image: null,
            teacher: "Kevin",
            date: "2026-12-20",
            startTime: "11:00",
            endTime: "12:00",
            price: 800,
            capacity: 5,
            description: "if、elif、else 與布林運算。",
            homework: "製作成績等級判斷程式。"
        },
        {
            id: "8",
            title: "Python 迴圈",
            image: null,
            teacher: "Kevin",
            date: "2026-12-20",
            startTime: "13:00",
            endTime: "14:00",
            price: 800,
            capacity: 5,
            description: "for loop、while loop、break 與 continue。",
            homework: "製作九九乘法表。"
        },
        {
            id: "9",
            title: "Python 資料結構",
            image: null,
            teacher: "Kevin",
            date: "2026-12-20",
            startTime: "15:00",
            endTime: "16:00",
            price: 1000,
            capacity: 4,
            description: "List、Tuple、Set 與 Dictionary 的操作及使用時機。",
            homework: "製作簡易學生管理系統。"
        },
        {
            id: "10",
            title: "Python Function",
            image: null,
            teacher: "Kevin",
            date: "2026-12-20",
            startTime: "17:00",
            endTime: "18:00",
            price: 1000,
            capacity: 4,
            description: "Function、參數、Return Value 與 LEGB Scope。",
            homework: "使用 Function 製作計算機。"
        },
        {
            id: "11",
            title: "英文口說練習",
            image: null,
            teacher: "Jessica",
            date: "2026-12-22",
            startTime: "19:00",
            endTime: "20:30",
            price: 1200,
            capacity: 2,
            description: "日常英文會話、自我介紹及情境式口說練習。",
            homework: "準備三分鐘英文自我介紹。"
        },
        {
            id: "12",
            title: "APCS 中高級：Dynamic Programming",
            image: null,
            teacher: "Kevin",
            date: "2026-12-24",
            startTime: "14:00",
            endTime: "17:00",
            price: 2400,
            capacity: 3,
            description:
                "1. Overlapping Subproblems\n" +
                "2. Optimal Substructure\n" +
                "3. Top-down Memoization\n" +
                "4. Bottom-up Tabulation\n" +
                "5. Knapsack Problem",
            homework: "完成 Climbing Stairs 與 Coin Change。"
        },
        {
            id: "13",
            title: "聖誕節免費程式體驗課",
            image: null,
            teacher: "Kevin",
            date: "2026-12-25",
            startTime: "10:00",
            endTime: "12:00",
            price: 0,
            capacity: 10,
            description: "使用 Python 製作簡易文字冒險遊戲，適合零基礎學生。",
            homework: ""
        },
        {
            id: "14",
            title: "React 網頁開發入門",
            image: null,
            teacher: "David",
            date: "2026-12-28",
            startTime: "14:00",
            endTime: "16:00",
            price: 2000,
            capacity: 4,
            description: "介紹 React Component、Props、State 與事件處理。",
            homework: "製作簡易 To-do List。"
        },
        {
            id: "15",
            title: "Python 期末成果驗收",
            image: null,
            teacher: "Kevin",
            date: "2026-12-30",
            startTime: "15:00",
            endTime: "17:00",
            price: 1600,
            capacity: 3,
            description: "學生專案展示、程式碼審查、除錯及個別學習建議。",
            homework: ""
        }
    ]);

    const [enrollments, setEnrollments] = useState<Enrollment[]>([
        {
            id: "1",
            courseId: "12",
            studentName: "陳小明",
            email: "ming@example.com",
            phone: null,
            line: null,
            status: "pending",
            updatedAt: "2026-12-21T18:30:00+08:00"
        },
        {
            id: "2",
            courseId: "12",
            studentName: "林小美",
            email: "mei@example.com",
            phone: "0912345678",
            line: "mei_demo",
            status: "refund_pending",
            updatedAt: "2026-12-21T17:30:00+08:00"
        },
        {
            id: "3",
            courseId: "13",
            studentName: "王小華",
            email: null,
            phone: null,
            line: "hua_demo",
            status: "pending",
            updatedAt: "2026-12-21T16:30:00+08:00"
        },
        {
            id: "4",
            courseId: "11",
            studentName: "張小宇",
            email: "yu@example.com",
            phone: null,
            line: null,
            status: "approved",
            updatedAt: "2026-12-21T15:30:00+08:00"
        },
        {
            id: "5",
            courseId: "14",
            studentName: "李小安",
            email: null,
            phone: null,
            line: null,
            status: "rejected",
            updatedAt: "2026-12-21T14:30:00+08:00"
        },
        {
            id: "6",
            courseId: "15",
            studentName: "黃小文",
            email: "wen@example.com",
            phone: null,
            line: null,
            status: "refunded",
            updatedAt: "2026-12-21T13:30:00+08:00"
        }
    ]);

    const [currentCourse, setCurrentCourse] =
        useState<Course | null>(null);

    // 接收 AddCourse 傳回的課程
    const handleAddCourse = (newCourse: Course) => {
        setCourses((prev) => [...prev, newCourse]);

        console.log("新增課程：", newCourse);
    };

    const handleEnrollmentStatusChange = (
        id: string,
        status: EnrollmentStatus
    ) => {
        setEnrollments((prev) =>
            prev.map((enrollment) =>
                enrollment.id === id
                    ? {
                        ...enrollment,
                        status,
                        updatedAt: new Date().toISOString()
                    }
                    : enrollment
            )
        );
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
                <section>
                    <EnrollmentList
                        courses={courses}
                        enrollments={enrollments}
                        onStatusChange={handleEnrollmentStatusChange}
                    />
                </section>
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
