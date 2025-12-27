import { useState } from 'react';
import './Login.css';
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function userLogin(e) {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("role", data.role);
      navigate("/home");
    } else {
      alert(data.error);
    }
  }

  return (
    <div className="login-page">
      <form className="login-form">
        <h1>Log In</h1>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={userLogin}>Log In</button>

        
        <p className="signup-text">
          New to Netflix?
          <span onClick={() => navigate("/signup")}> Sign up now.</span>
        </p>
      </form>
    </div>
  );
};

export default Login;






