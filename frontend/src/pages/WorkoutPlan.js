function WorkoutPlan() {
    const workouts = [
      { name: "Full Body Workout", sets: 3, reps: 12, rest: "60s" },
      { name: "Leg Day", sets: 4, reps: 10, rest: "90s" },
      { name: "Upper Body Strength", sets: 3, reps: 8, rest: "75s" },
    ];
  
    return (
      <div className="workout-container">
        <h2>Workout Plan</h2>
        <ul>
          {workouts.map((workout, index) => (
            <li key={index}>
              <strong>{workout.name}</strong> - {workout.sets} sets of {workout.reps} reps, Rest: {workout.rest}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  export default WorkoutPlan;
  