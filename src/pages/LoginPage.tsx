import "../styles/LoginPage.css";
import { useNavigate } from "react-router-dom";

function LoginPage() {
    const navigate = useNavigate();
    return (
        <div className="login-container">
            <form className="login-form" onSubmit={(e) => {
                e.preventDefault();
                // Handle login logic here
                navigate("/dashboard");}}>
                <h1>歡迎回來</h1>

                <label>信箱</label>
                <input
                    type="email"
                    placeholder="輸入您的信箱"
                    required
                />

                <label>密碼</label>
                <input
                    type="password"
                    placeholder="輸入您的密碼"
                    required
                />

                <button type="submit">登入</button>
            </form>
        </div>
    );
}

export default LoginPage;