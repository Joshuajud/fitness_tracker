import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");  // ✅ Fix: Define email state
  const navigate = useNavigate();  // ✅ Fix: Initialize navigate

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:5000/signup", { username, password, email });
      alert("Signup successful! Please log in.");
      navigate("/");  // ✅ Redirect to login page
    } catch (error) {
      alert(error.response?.data?.error || "Signup failed!");
    }
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
      <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} /> {/* ✅ Fix: Add email field */}
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleSignup}>Sign Up</button>

      <p>Already have an account? <span className="signup-link" onClick={() => navigate("/")}>Login here</span></p>
    </div>
  );
}

export default Signup;
