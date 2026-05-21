import { useState, useEffect } from "react";
import axios from "axios";

function Today() {
  const [steps, setSteps] = useState(0);
  const user = localStorage.getItem("user");

  useEffect(() => {
    axios.get(`http://localhost:5000/steps/${user}`).then((res) => {
      setSteps(res.data.steps || 0);
    });
  }, [user]);

  const updateSteps = (newSteps) => {
    setSteps(newSteps);
    axios.post("http://localhost:5000/steps", { user, steps: newSteps });
  };

  return (
    <div className="today-container">
      <h2>Today's Progress</h2>
      <p>Steps: {steps}</p>
      <button onClick={() => updateSteps(steps + 100)}>+100 Steps</button>
    </div>
  );
}
export default Today;
