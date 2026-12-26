
import { useState } from "react";
import type * as React from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

type LoginPageProps = {
    onLogin: () => void;
};

function LoginPage({ onLogin }: LoginPageProps) {

    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    useDocumentTitle("Login");

    function handleLogin(e: React.FormEvent) {

        e.preventDefault();

        if (username === "admin" && password === "1234") {

            onLogin();

        } else {

            alert("Username or password is incorrect!");

        }

    }

    return (
        <div className="login-container">

            <form className="login-box" onSubmit={handleLogin}>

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

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default LoginPage;
