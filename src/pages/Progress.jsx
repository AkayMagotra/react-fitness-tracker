import { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import './Progress.css';

function Progress() {
  const [progressStats, setProgressStats] = useState({
    totalWorkouts: 0,
    thisWeek: 0,
    thisMonth: 0,
    avgPerWeek: 0,
    currentStreak: 0,
    longestStreak: 0,
    totalExercises: 0,
    favoriteType: 'N/A'
  });

  const [weeklyData, setWeeklyData] = useState([]);

  useEffect(() => {
    calculateProgress();
  }, []);

  // Calculate all progress statistics
  const calculateProgress = () => {
    const completedWorkouts = JSON.parse(localStorage.getItem('completedWorkouts') || '[]');
    
    if (completedWorkouts.length === 0) {
      return;
    }

    const now = new Date();
    
    // Total workouts
    const total = completedWorkouts.length;

    // This week
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisWeek = completedWorkouts.filter(w => 
      new Date(w.completedAt) >= oneWeekAgo
    ).length;

    // This month
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const thisMonth = completedWorkouts.filter(w => 
      new Date(w.completedAt) >= oneMonthAgo
    ).length;

    // Average per week
    const firstWorkout = new Date(completedWorkouts[0].completedAt);
    const weeksSinceStart = Math.max(1, Math.ceil((now - firstWorkout) / (7 * 24 * 60 * 60 * 1000)));
    const avgPerWeek = (total / weeksSinceStart).toFixed(1);

    // Current streak
    const currentStreak = calculateCurrentStreak(completedWorkouts);

    // Longest streak
    const longestStreak = calculateLongestStreak(completedWorkouts);

    // Total exercises
    const totalExercises = completedWorkouts.reduce((sum, workout) => 
      sum + (workout.exercises?.length || 0), 0
    );

    // Favorite workout type
    const favoriteType = calculateFavoriteType(completedWorkouts);

    // Weekly data for chart
    const weekly = calculateWeeklyData(completedWorkouts);

    setProgressStats({
      totalWorkouts: total,
      thisWeek,
      thisMonth,
      avgPerWeek,
      currentStreak,
      longestStreak,
      totalExercises,
      favoriteType
    });

    setWeeklyData(weekly);
  };

  // Calculate current workout streak
  const calculateCurrentStreak = (workouts) => {
    if (workouts.length === 0) return 0;

    const sorted = [...workouts].sort((a, b) => 
      new Date(b.completedAt) - new Date(a.completedAt)
    );

    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (let workout of sorted) {
      const workoutDate = new Date(workout.completedAt);
      workoutDate.setHours(0, 0, 0, 0);
      
      const diffDays = Math.floor((currentDate - workoutDate) / (1000 * 60 * 60 * 24));
      
      if (diffDays <= 1) {
        streak++;
        currentDate = workoutDate;
      } else {
        break;
      }
    }

    return streak;
  };

  // Calculate longest workout streak
  const calculateLongestStreak = (workouts) => {
    if (workouts.length === 0) return 0;

    const sorted = [...workouts].sort((a, b) => 
      new Date(a.completedAt) - new Date(b.completedAt)
    );

    let maxStreak = 1;
    let currentStreak = 1;
    let prevDate = new Date(sorted[0].completedAt);
    prevDate.setHours(0, 0, 0, 0);

    for (let i = 1; i < sorted.length; i++) {
      const currentDate = new Date(sorted[i].completedAt);
      currentDate.setHours(0, 0, 0, 0);
      
      const diffDays = Math.floor((currentDate - prevDate) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else if (diffDays > 1) {
        currentStreak = 1;
      }
      
      prevDate = currentDate;
    }

    return maxStreak;
  };

  // Calculate favorite workout type
  const calculateFavoriteType = (workouts) => {
    const typeCounts = {};
    
    workouts.forEach(workout => {
      typeCounts[workout.type] = (typeCounts[workout.type] || 0) + 1;
    });

    let maxType = 'N/A';
    let maxCount = 0;

    for (let type in typeCounts) {
      if (typeCounts[type] > maxCount) {
        maxCount = typeCounts[type];
        maxType = type;
      }
    }

    return maxType;
  };

  // Calculate weekly workout data for last 7 weeks
  const calculateWeeklyData = (workouts) => {
    const weeks = [];
    const now = new Date();

    for (let i = 6; i >= 0; i--) {
      const weekStart = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000);
      const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);
      
      const count = workouts.filter(w => {
        const workoutDate = new Date(w.completedAt);
        return workoutDate >= weekStart && workoutDate < weekEnd;
      }).length;

      weeks.push({
        week: `W${7 - i}`,
        count
      });
    }

    return weeks;
  };

  return (
    <div className="progress fade-in">
      <div className="page-header">
        <h1>Progress Tracker</h1>
        <p>Monitor your fitness journey and achievements</p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-4 mb-2">
        <StatCard 
          icon="💪" 
          label="Total Workouts" 
          value={progressStats.totalWorkouts}
          color="primary"
        />
        <StatCard 
          icon="📅" 
          label="This Week" 
          value={progressStats.thisWeek}
          color="secondary"
        />
        <StatCard 
          icon="📆" 
          label="This Month" 
          value={progressStats.thisMonth}
          color="primary"
        />
        <StatCard 
          icon="📊" 
          label="Avg/Week" 
          value={progressStats.avgPerWeek}
          color="secondary"
        />
      </div>

      {/* Streaks and Achievements */}
      <div className="grid grid-3 mb-2">
        <StatCard 
          icon="🔥" 
          label="Current Streak" 
          value={`${progressStats.currentStreak} days`}
          color="danger"
        />
        <StatCard 
          icon="🏆" 
          label="Longest Streak" 
          value={`${progressStats.longestStreak} days`}
          color="primary"
        />
        <StatCard 
          icon="💯" 
          label="Total Exercises" 
          value={progressStats.totalExercises}
          color="secondary"
        />
      </div>

      {/* Insights */}
      <div className="insights-section">
        <h2 className="section-title">Insights</h2>
        <div className="grid grid-2">
          <div className="insight-card">
            <div className="insight-icon">❤️</div>
            <h3 className="insight-title">Favorite Workout</h3>
            <p className="insight-value">{progressStats.favoriteType}</p>
            <p className="insight-desc">Your most logged workout type</p>
          </div>

          <div className="insight-card">
            <div className="insight-icon">⚡</div>
            <h3 className="insight-title">Consistency</h3>
            <p className="insight-value">
              {progressStats.avgPerWeek > 3 ? 'Excellent' : 
               progressStats.avgPerWeek > 2 ? 'Good' : 
               progressStats.avgPerWeek > 0 ? 'Keep Going' : 'Start Now'}
            </p>
            <p className="insight-desc">Based on your average weekly workouts</p>
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div className="chart-section">
        <h2 className="section-title">Last 7 Weeks</h2>
        <div className="chart-container">
          {weeklyData.map((week, index) => (
            <div key={index} className="chart-bar-wrapper">
              <div className="chart-bar">
                <div 
                  className="chart-bar-fill"
                  style={{ 
                    height: `${Math.min(week.count * 20, 100)}%`
                  }}
                >
                  {week.count > 0 && <span className="bar-value">{week.count}</span>}
                </div>
              </div>
              <div className="chart-label">{week.week}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Progress;
