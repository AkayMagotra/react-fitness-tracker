import { useState, useEffect } from 'react';
import ExerciseForm from '../components/ExerciseForm';
import WorkoutCard from '../components/WorkoutCard';
import './Planner.css';

function Planner() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedType, setSelectedType] = useState('Push');
  const [exercises, setExercises] = useState([]);
  const [plannedWorkouts, setPlannedWorkouts] = useState([]);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const workoutTypes = ['Push', 'Pull', 'Legs', 'Cardio'];

  useEffect(() => {
    loadPlannedWorkouts();
  }, []);

  // Load planned workouts from localStorage
  const loadPlannedWorkouts = () => {
    const stored = localStorage.getItem('plannedWorkouts');
    if (stored) {
      setPlannedWorkouts(JSON.parse(stored));
    }
  };

  // Add exercise to current workout
  const handleAddExercise = (exercise) => {
    setExercises([...exercises, exercise]);
  };

  // Remove exercise from current workout
  const handleRemoveExercise = (index) => {
    const updated = exercises.filter((_, i) => i !== index);
    setExercises(updated);
  };

  // Save workout plan
  const handleSaveWorkout = () => {
    if (exercises.length === 0) {
      alert('Please add at least one exercise');
      return;
    }

    // Check if workout already exists for this day
    const existingIndex = plannedWorkouts.findIndex(w => w.day === selectedDay);
    
    const newWorkout = {
      id: existingIndex >= 0 ? plannedWorkouts[existingIndex].id : Date.now(),
      day: selectedDay,
      type: selectedType,
      exercises: exercises
    };

    let updatedWorkouts;
    if (existingIndex >= 0) {
      // Update existing workout
      updatedWorkouts = [...plannedWorkouts];
      updatedWorkouts[existingIndex] = newWorkout;
    } else {
      // Add new workout
      updatedWorkouts = [...plannedWorkouts, newWorkout];
    }

    // Save to localStorage
    localStorage.setItem('plannedWorkouts', JSON.stringify(updatedWorkouts));
    setPlannedWorkouts(updatedWorkouts);
    
    // Reset form
    setExercises([]);
    alert('Workout saved successfully!');
  };

  // Delete workout plan
  const handleDeleteWorkout = (id) => {
    if (window.confirm('Are you sure you want to delete this workout?')) {
      const updated = plannedWorkouts.filter(w => w.id !== id);
      localStorage.setItem('plannedWorkouts', JSON.stringify(updated));
      setPlannedWorkouts(updated);
    }
  };

  // Load existing workout for editing
  const handleEditWorkout = (day) => {
    const workout = plannedWorkouts.find(w => w.day === day);
    if (workout) {
      setSelectedDay(workout.day);
      setSelectedType(workout.type);
      setExercises(workout.exercises);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="planner fade-in">
      <div className="page-header">
        <h1>Workout Planner</h1>
        <p>Plan your weekly workout routine</p>
      </div>

      {/* Workout Creation Form */}
      <div className="planner-form card mb-2">
        <h2 className="form-title">Create Workout</h2>

        <div className="grid grid-2 mb-2">
          <div className="form-group">
            <label>Select Day</label>
            <select 
              className="form-control"
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
            >
              {days.map(day => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Workout Type</label>
            <select 
              className="form-control"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              {workoutTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Exercise Form */}
        <div className="form-group">
          <label>Add Exercises</label>
          <ExerciseForm onAddExercise={handleAddExercise} />
        </div>

        {/* Current Exercises List */}
        {exercises.length > 0 && (
          <div className="current-exercises">
            <h3 className="exercises-title">Exercises ({exercises.length})</h3>
            <div className="exercises-list">
              {exercises.map((exercise, index) => (
                <div key={index} className="exercise-preview">
                  <div className="exercise-preview-info">
                    <span className="exercise-preview-name">{exercise.name}</span>
                    <span className="exercise-preview-details">
                      {exercise.sets} sets × {exercise.reps} reps
                    </span>
                  </div>
                  <button 
                    className="btn-remove"
                    onClick={() => handleRemoveExercise(index)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Save Button */}
        <button 
          className="btn btn-primary btn-large"
          onClick={handleSaveWorkout}
        >
          💾 Save Workout Plan
        </button>
      </div>

      {/* Planned Workouts List */}
      <div className="planned-workouts">
        <h2 className="section-title">Your Workout Plans</h2>
        {plannedWorkouts.length > 0 ? (
          <div className="grid grid-2">
            {plannedWorkouts.map(workout => (
              <div key={workout.id} onClick={() => handleEditWorkout(workout.day)}>
                <WorkoutCard 
                  workout={workout}
                  onDelete={handleDeleteWorkout}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">📝</span>
            <p>No workout plans created yet</p>
            <p className="empty-hint">Create your first workout plan above</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Planner;
