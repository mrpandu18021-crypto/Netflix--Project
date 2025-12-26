import { useState } from 'react';
import './Login.css';
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [ email, setEmail] = useState("");
  const[ password, setPassword] = useState("");

  const navigate = useNavigate();

  async function userLogin(e){
    e.preventDefault();
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers:{
        "Content-type" : "application/json"
      },
      body: JSON.stringify({ email, password})
    });
    const data = await response.json();
    console.log(data);
    if(response.ok){
      navigate("/home");
      localStorage.setItem("role", data.role)
    } else{
      alert(data.error)
    }
  }


  return (
    <div className="login-page">
      <form className="login-form">
        <h1>Login</h1>

        <input
          type="email"
          placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" onClick={userLogin}>Login</button>
      </form>
    </div>
  );
};

export default Login;





