import TeacherDashboard from "./TeacherDashboard";
import StudentDashboard from "./StudentDashboard";

function DashboardPage() {
    const role = "student"; // 假設這裡是從登入資訊取得的使用者角色

    if (role === "student") {
        return <StudentDashboard />;
    } else {
        return <TeacherDashboard />;
    }
}

export default DashboardPage;