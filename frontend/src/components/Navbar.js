import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/workout-plan">Workout Plan</Link></li>
        <li><Link to="/today">Today</Link></li>
        <li><button onClick={() => { localStorage.removeItem("user"); window.location.href = "/"; }}>Logout</button></li>
      </ul>
    </nav>
  );
}
export default Navbar;
