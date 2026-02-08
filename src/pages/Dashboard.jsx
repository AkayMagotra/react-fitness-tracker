import { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import WorkoutCard from '../components/WorkoutCard';
import './Dashboard.css';

function Dashboard() {
  const [todayWorkout, setTodayWorkout] = useState(null);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    weeklyWorkouts: 0,
    currentStreak: 0
  });
  const [quote, setQuote] = useState('');

  // Array of motivational quotes
  const quotes = [
    "The only bad workout is the one that didn't happen.",
    "Your body can stand almost anything. It's your mind you have to convince.",
    "Success starts with self-discipline.",
    "The pain you feel today will be the strength you feel tomorrow.",
    "Don't wish for it, work for it.",
    "Strive for progress, not perfection.",
    "The harder you work, the luckier you get.",
    "Make yourself proud.",
    "Champions train, losers complain."
  ];

  useEffect(() => {
    loadDashboardData();
    // Set random motivational quote
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  // Load dashboard data from localStorage
  const loadDashboardData = () => {
    // Get today's day of week
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];

    // Load planned workouts
    const plannedWorkouts = JSON.parse(localStorage.getItem('plannedWorkouts') || '[]');
    const workoutForToday = plannedWorkouts.find(w => w.day === today);
    
    // Load completed workouts
    const completedWorkouts = JSON.parse(localStorage.getItem('completedWorkouts') || '[]');

    // Check if today's workout is completed
    if (workoutForToday) {
      const isCompleted = completedWorkouts.some(
        cw => cw.id === workoutForToday.id && 
        new Date(cw.completedAt).toDateString() === new Date().toDateString()
      );
      
      setTodayWorkout({
        ...workoutForToday,
        isCompleted
      });
    }

    // Calculate weekly workouts (last 7 days)
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const weeklyCount = completedWorkouts.filter(w => 
      new Date(w.completedAt) >= oneWeekAgo
    ).length;

    // Update stats
    setStats({
      totalWorkouts: completedWorkouts.length,
      weeklyWorkouts: weeklyCount,
      currentStreak: calculateStreak(completedWorkouts)
    });
  };

  // Calculate workout streak
  const calculateStreak = (completedWorkouts) => {
    if (completedWorkouts.length === 0) return 0;

    // Sort by date descending
    const sorted = [...completedWorkouts].sort((a, b) => 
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

  // Mark workout as complete
  const handleCompleteWorkout = () => {
    if (!todayWorkout) return;

    const completedWorkouts = JSON.parse(localStorage.getItem('completedWorkouts') || '[]');
    
    // Add completed workout
    completedWorkouts.push({
      ...todayWorkout,
      completedAt: new Date().toISOString()
    });

    localStorage.setItem('completedWorkouts', JSON.stringify(completedWorkouts));
    
    // Reload dashboard
    loadDashboardData();
  };

  return (
    <div className="dashboard fade-in">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Track your fitness journey</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-4 mb-2">
        <StatCard 
          icon="💪" 
          label="Total Workouts" 
          value={stats.totalWorkouts}
          color="primary"
        />
        <StatCard 
          icon="📅" 
          label="This Week" 
          value={stats.weeklyWorkouts}
          color="secondary"
        />
        <StatCard 
          icon="🔥" 
          label="Current Streak" 
          value={`${stats.currentStreak} days`}
          color="danger"
        />
        <StatCard 
          icon="⭐" 
          label="Status" 
          value={stats.currentStreak > 0 ? "Active" : "Start"}
          color="primary"
        />
      </div>

      {/* Motivational Quote */}
      <div className="quote-card mb-2">
        <div className="quote-icon">💬</div>
        <p className="quote-text">"{quote}"</p>
      </div>

      {/* Today's Workout */}
      <div className="today-workout">
        <h2 className="section-title">Today's Workout</h2>
        {todayWorkout ? (
          <WorkoutCard 
            workout={todayWorkout}
            isCompleted={todayWorkout.isCompleted}
            onComplete={handleCompleteWorkout}
          />
        ) : (
          <div className="empty-state">
            <span className="empty-icon">📋</span>
            <p>No workout planned for today</p>
            <p className="empty-hint">Visit the Planner to schedule your workouts</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
