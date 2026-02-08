import { useState, useEffect } from 'react';
import WorkoutCard from '../components/WorkoutCard';
import './Logger.css';

function Logger() {
  const [plannedWorkouts, setPlannedWorkouts] = useState([]);
  const [completedWorkouts, setCompletedWorkouts] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('all');

  useEffect(() => {
    loadWorkouts();
  }, []);

  // Load workouts from localStorage
  const loadWorkouts = () => {
    const planned = JSON.parse(localStorage.getItem('plannedWorkouts') || '[]');
    const completed = JSON.parse(localStorage.getItem('completedWorkouts') || '[]');
    
    setPlannedWorkouts(planned);
    setCompletedWorkouts(completed);
  };

  // Check if workout is completed today
  const isCompletedToday = (workoutId) => {
    const today = new Date().toDateString();
    return completedWorkouts.some(
      cw => cw.id === workoutId && new Date(cw.completedAt).toDateString() === today
    );
  };

  // Mark workout as complete
  const handleCompleteWorkout = (workoutId) => {
    // Check if already completed today
    if (isCompletedToday(workoutId)) {
      alert('This workout is already completed today!');
      return;
    }

    const workout = plannedWorkouts.find(w => w.id === workoutId);
    if (!workout) return;

    const completedWorkout = {
      ...workout,
      completedAt: new Date().toISOString()
    };

    const updated = [...completedWorkouts, completedWorkout];
    localStorage.setItem('completedWorkouts', JSON.stringify(updated));
    setCompletedWorkouts(updated);
    
    alert('Workout logged successfully! 🎉');
  };

  // Delete completed workout log
  const handleDeleteLog = (index) => {
    if (window.confirm('Are you sure you want to delete this log?')) {
      const updated = completedWorkouts.filter((_, i) => i !== index);
      localStorage.setItem('completedWorkouts', JSON.stringify(updated));
      setCompletedWorkouts(updated);
    }
  };

  // Filter completed workouts
  const getFilteredCompletedWorkouts = () => {
    if (selectedFilter === 'all') return completedWorkouts;
    
    const now = new Date();
    let startDate;

    if (selectedFilter === 'today') {
      startDate = new Date(now.setHours(0, 0, 0, 0));
    } else if (selectedFilter === 'week') {
      startDate = new Date(now.setDate(now.getDate() - 7));
    } else if (selectedFilter === 'month') {
      startDate = new Date(now.setMonth(now.getMonth() - 1));
    }

    return completedWorkouts.filter(w => 
      new Date(w.completedAt) >= startDate
    );
  };

  const filteredCompleted = getFilteredCompletedWorkouts();

  return (
    <div className="logger fade-in">
      <div className="page-header">
        <h1>Workout Logger</h1>
        <p>Log and track your completed workouts</p>
      </div>

      {/* Available Workouts to Log */}
      <div className="logger-section">
        <h2 className="section-title">Log Today's Workout</h2>
        {plannedWorkouts.length > 0 ? (
          <div className="grid grid-2">
            {plannedWorkouts.map(workout => (
              <WorkoutCard 
                key={workout.id}
                workout={workout}
                isCompleted={isCompletedToday(workout.id)}
                onComplete={handleCompleteWorkout}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">📋</span>
            <p>No workout plans available</p>
            <p className="empty-hint">Create workout plans in the Planner first</p>
          </div>
        )}
      </div>

      {/* Completed Workouts History */}
      <div className="logger-section">
        <div className="section-header">
          <h2 className="section-title">Workout History</h2>
          <div className="filter-buttons">
            <button 
              className={`btn-filter ${selectedFilter === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedFilter('all')}
            >
              All
            </button>
            <button 
              className={`btn-filter ${selectedFilter === 'today' ? 'active' : ''}`}
              onClick={() => setSelectedFilter('today')}
            >
              Today
            </button>
            <button 
              className={`btn-filter ${selectedFilter === 'week' ? 'active' : ''}`}
              onClick={() => setSelectedFilter('week')}
            >
              Week
            </button>
            <button 
              className={`btn-filter ${selectedFilter === 'month' ? 'active' : ''}`}
              onClick={() => setSelectedFilter('month')}
            >
              Month
            </button>
          </div>
        </div>

        {filteredCompleted.length > 0 ? (
          <div className="history-list">
            {filteredCompleted
              .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
              .map((workout, index) => (
                <div key={index} className="history-item">
                  <div className="history-header">
                    <div className="history-date">
                      <span className="date-icon">📅</span>
                      <span>{new Date(workout.completedAt).toLocaleDateString()}</span>
                      <span className="time">
                        {new Date(workout.completedAt).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                    </div>
                    <button 
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteLog(index)}
                    >
                      Delete
                    </button>
                  </div>
                  <WorkoutCard 
                    workout={workout}
                    isCompleted={true}
                  />
                </div>
              ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon">📊</span>
            <p>No completed workouts found</p>
            <p className="empty-hint">Start logging your workouts above</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Logger;
