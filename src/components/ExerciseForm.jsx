import { useState } from 'react';
import './ExerciseForm.css';

/**
 * ExerciseForm Component - Form to add exercises with sets and reps
 * @param {function} onAddExercise - Callback when exercise is added
 */
function ExerciseForm({ onAddExercise }) {
  const [exerciseName, setExerciseName] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!exerciseName.trim() || !sets || !reps) {
      alert('Please fill in all fields');
      return;
    }

    // Create exercise object
    const exercise = {
      name: exerciseName.trim(),
      sets: parseInt(sets),
      reps: parseInt(reps)
    };

    // Call parent callback
    onAddExercise(exercise);

    // Reset form
    setExerciseName('');
    setSets('');
    setReps('');
  };

  return (
    <form className="exercise-form" onSubmit={handleSubmit}>
      <div className="exercise-form-row">
        <div className="form-group flex-grow">
          <input
            type="text"
            className="form-control"
            placeholder="Exercise name (e.g., Bench Press)"
            value={exerciseName}
            onChange={(e) => setExerciseName(e.target.value)}
          />
        </div>

        <div className="form-group form-group-small">
          <input
            type="number"
            className="form-control"
            placeholder="Sets"
            min="1"
            max="10"
            value={sets}
            onChange={(e) => setSets(e.target.value)}
          />
        </div>

        <div className="form-group form-group-small">
          <input
            type="number"
            className="form-control"
            placeholder="Reps"
            min="1"
            max="100"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary btn-add">
          + Add
        </button>
      </div>
    </form>
  );
}

export default ExerciseForm;
