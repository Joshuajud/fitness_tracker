import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", { username, password });

      if (res.data.success) {
        localStorage.setItem("user", username);
        setUser(username);
        navigate("/profile");  // Redirect after successful login
      } else {
        alert(res.data.error || "Login failed");
      }
    } catch (error) {
      alert(error.response?.data?.error || "Invalid credentials");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      
      {/* Signup Option */}
      <p>Don't have an account? <span className="signup-link" onClick={() => navigate("/signup")}>Sign up here</span></p>
      
    </div>
  );
}

export default Login;
