import { useNavigate } from "react-router-dom";
import "../styles/RegisterPage.css";

function RegisterPage() {
    const navigate = useNavigate();

    return (
        <div className="register-container">
            <form className="register-form" onSubmit={(e) => {
                e.preventDefault();
                // Handle registration logic here
                navigate("/dashboard");}}>
                <h1>歡迎你的加入</h1>
                <p>創建你的 Kemu 帳戶</p>

                <label>用戶名</label>
                <input
                    type="text"
                    placeholder="輸入你的用戶名"
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    placeholder="輸入你的信箱"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="輸入你的密碼"
                    required
                />

                <label>Confirm Password</label>
                <input
                    type="password"
                    placeholder="確認你的密碼"
                    required
                />

                <button type="submit">註冊</button>

                <p>
                    已經有帳戶了？{" "}
                    <span onClick={() => navigate("/login")}>
                        登入
                    </span>
                </p>
            </form>
        </div>
    );
}

export default RegisterPage;