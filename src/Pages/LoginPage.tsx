
import { useState } from "react";

type LoginPageProps = {
    onLogin: () => void;
};

function LoginPage({ onLogin }: LoginPageProps) {

    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    function handleLogin() {

        if (username === "admin" && password === "1234") {

            onLogin();

        } else {

            alert("Username or password is incorrect!");

        }

    }

    return (
        <div className="login-container">

            <div className="login-box">

                <h1>Welcome Back</h1>

                <p>Please login to your account</p>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleLogin}>
                    Login
                </button>

            </div>

        </div>
    );
}

export default LoginPage;
