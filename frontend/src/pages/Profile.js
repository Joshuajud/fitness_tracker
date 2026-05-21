import { useEffect, useState } from "react";
import axios from "axios";

function Profile({ user }) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    console.log("Received user in Profile.js:", user);
    if (!user) {
      console.log("No user found, not fetching profile.");
      return;
    }

    axios.get(`http://localhost:5000/profile/${user}`)
      .then((res) => {
        console.log("Profile data from server:", res.data);
        setProfile(res.data);
      })
      .catch((error) => {
        console.error("Error fetching profile:", error);
      });
  }, [user]);

  if (!profile) {
    return <h2>Loading Profile...</h2>;
  }

  return (
    <div className="profile-container">
      <h2>Profile</h2>
      <p>Username: {profile.username}</p>
      <p>Email: {profile.email}</p>
      <p>Height: {profile.height} cm</p>
      <p>Weight: {profile.weight} kg</p>
      <p>Goal: {profile.goal}</p>
    </div>
  );
}

export default Profile;
