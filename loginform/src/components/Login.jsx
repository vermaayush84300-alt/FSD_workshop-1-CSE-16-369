import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");

        try {
            const res = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    password
                })
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );

                localStorage.setItem("isLoggedIn", "true");

                navigate("/dashboard");
            } else {
                setError(data.message);
            }

        } catch (error) {
            setError("Server is not running.");
        }
    };

    return (
        <div className="page-container">
            <div className="auth-card">

                <div className="auth-header">
                    <h1>Welcome Back</h1>
                    <p>Login to your account</p>
                </div>

                <form onSubmit={handleLogin}>

                    <div className="input-group">
                        <label>Username</label>

                        <input
                            type="text"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) =>
                                setUsername(e.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            required
                        />
                    </div>

                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="main-button"
                    >
                        Login
                    </button>

                </form>

                <div className="switch-text">
                    <span>Don't have an account?</span>

                    <button
                        type="button"
                        className="link-button"
                        onClick={() => navigate("/signup")}
                    >
                        Sign Up
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Login;