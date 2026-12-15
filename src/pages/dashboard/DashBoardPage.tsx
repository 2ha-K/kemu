import TeacherDashboard from "./TeacherDashboard";
import StudentDashboard from "./StudentDashboard";

function DashboardPage() {
    const role = "teacher";

    if (role === "teacher") {
        return <TeacherDashboard />;
    } else {
        return <StudentDashboard />;
    }
}

export default DashboardPage;