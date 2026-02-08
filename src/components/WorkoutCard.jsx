import './WorkoutCard.css';

/**
 * WorkoutCard Component - Displays workout details with exercises
 * @param {object} workout - Workout object containing day, type, exercises
 * @param {function} onComplete - Optional callback when workout is marked complete
 * @param {function} onDelete - Optional callback to delete workout
 * @param {boolean} isCompleted - Whether workout is already completed
 */
function WorkoutCard({ workout, onComplete, onDelete, isCompleted = false }) {
  // Get workout type emoji
  const getTypeEmoji = (type) => {
    const emojiMap = {
      'Push': '💪',
      'Pull': '🔥',
      'Legs': '🦵',
      'Cardio': '🏃'
    };
    return emojiMap[type] || '🏋️';
  };

  return (
    <div className={`workout-card fade-in ${isCompleted ? 'completed' : ''}`}>
      <div className="workout-card-header">
        <div className="workout-info">
          <span className="workout-emoji">{getTypeEmoji(workout.type)}</span>
          <div>
            <h3 className="workout-day">{workout.day}</h3>
            <p className="workout-type">{workout.type} Day</p>
          </div>
        </div>
        {isCompleted && <span className="completed-badge">✓ Completed</span>}
      </div>

      <div className="workout-exercises">
        {workout.exercises && workout.exercises.length > 0 ? (
          workout.exercises.map((exercise, index) => (
            <div key={index} className="exercise-item">
              <span className="exercise-name">{exercise.name}</span>
              <span className="exercise-details">
                {exercise.sets} sets × {exercise.reps} reps
              </span>
            </div>
          ))
        ) : (
          <p className="no-exercises">No exercises added yet</p>
        )}
      </div>

      <div className="workout-card-actions">
        {onComplete && !isCompleted && (
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => onComplete(workout.id)}
          >
            Mark Complete
          </button>
        )}
        {onDelete && (
          <button 
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(workout.id)}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

export default WorkoutCard;
