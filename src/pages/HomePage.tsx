import { useNavigate } from "react-router-dom";
import "../styles/HomePage.css";

function HomePage() {
    const navigate = useNavigate();

    return (
        <main className="home-container">
            <h1>Kemu</h1>

            <section>
                <button onClick={() => navigate("/login")}>
                    登入
                </button>

                <button onClick={() => navigate("/register")}>
                    註冊新帳戶
                </button>
            </section>
        </main>
    );
}

export default HomePage;