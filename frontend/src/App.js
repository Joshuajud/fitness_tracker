import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Today from "./pages/Today";
import Navbar from "./components/Navbar";
import WorkoutPlan from "./pages/WorkoutPlan";

function App() {
  const [user, setUser] = useState(null); // Initially set to null

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    console.log("Stored user in App.js:", storedUser);
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  return (
    <Router>
      {user && <Navbar />}
      <Routes>
        {/* Redirect root to login or profile */}
        <Route
          path="/"
          element={user ? <Navigate to="/profile" /> : <Login setUser={setUser} />}
        />
        <Route path="/signup" element={<Signup setUser={setUser} />} />
        <Route path="/profile" element={user ? <Profile user={user} /> : <Navigate to="/" />} />
        <Route path="/today" element={user ? <Today /> : <Navigate to="/" />} />
        <Route path="/workout-plan" element={user ? <WorkoutPlan /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
