import { useState, useEffect } from 'react';
import './Profile.css';

function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    weight: '',
    height: '',
    goal: 'Build Muscle',
    experience: 'Beginner'
  });

  const [isEditing, setIsEditing] = useState(false);

  const goals = [
    'Build Muscle',
    'Lose Weight',
    'Improve Endurance',
    'General Fitness',
    'Athletic Performance'
  ];

  const experienceLevels = [
    'Beginner',
    'Intermediate',
    'Advanced',
    'Expert'
  ];

  useEffect(() => {
    loadProfile();
  }, []);

  // Load profile from localStorage
  const loadProfile = () => {
    const stored = localStorage.getItem('userProfile');
    if (stored) {
      setProfile(JSON.parse(stored));
    } else {
      setIsEditing(true); // Show form if no profile exists
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Save profile
  const handleSave = (e) => {
    e.preventDefault();
    
    if (!profile.name.trim()) {
      alert('Please enter your name');
      return;
    }

    localStorage.setItem('userProfile', JSON.stringify(profile));
    setIsEditing(false);
    alert('Profile saved successfully!');
  };

  // Calculate BMI
  const calculateBMI = () => {
    if (!profile.weight || !profile.height) return 'N/A';
    
    const weightKg = parseFloat(profile.weight);
    const heightM = parseFloat(profile.height) / 100;
    const bmi = (weightKg / (heightM * heightM)).toFixed(1);
    
    return bmi;
  };

  // Get BMI category
  const getBMICategory = (bmi) => {
    if (bmi === 'N/A') return 'N/A';
    
    const bmiValue = parseFloat(bmi);
    if (bmiValue < 18.5) return 'Underweight';
    if (bmiValue < 25) return 'Normal';
    if (bmiValue < 30) return 'Overweight';
    return 'Obese';
  };

  const bmi = calculateBMI();
  const bmiCategory = getBMICategory(bmi);

  return (
    <div className="profile fade-in">
      <div className="page-header">
        <h1>User Profile</h1>
        <p>Manage your personal fitness information</p>
      </div>

      {!isEditing ? (
        // Profile View Mode
        <div className="profile-view">
          <div className="profile-header-card">
            <div className="profile-avatar">
              <span className="avatar-emoji">👤</span>
            </div>
            <div className="profile-info">
              <h2 className="profile-name">{profile.name}</h2>
              <p className="profile-goal">{profile.goal}</p>
              <span className="profile-badge">{profile.experience}</span>
            </div>
            <button 
              className="btn btn-primary"
              onClick={() => setIsEditing(true)}
            >
              ✏️ Edit Profile
            </button>
          </div>

          <div className="grid grid-2 mb-2">
            <div className="info-card">
              <div className="info-icon">📏</div>
              <div className="info-content">
                <h3 className="info-label">Height</h3>
                <p className="info-value">
                  {profile.height ? `${profile.height} cm` : 'Not set'}
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">⚖️</div>
              <div className="info-content">
                <h3 className="info-label">Weight</h3>
                <p className="info-value">
                  {profile.weight ? `${profile.weight} kg` : 'Not set'}
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">👶</div>
              <div className="info-content">
                <h3 className="info-label">Age</h3>
                <p className="info-value">
                  {profile.age ? `${profile.age} years` : 'Not set'}
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📊</div>
              <div className="info-content">
                <h3 className="info-label">BMI</h3>
                <p className="info-value">{bmi}</p>
                <p className="info-category">{bmiCategory}</p>
              </div>
            </div>
          </div>

          <div className="goal-card">
            <h3 className="goal-title">🎯 Current Goal</h3>
            <p className="goal-description">{profile.goal}</p>
            <div className="goal-tips">
              <h4>Tips for your goal:</h4>
              <ul>
                {profile.goal === 'Build Muscle' && (
                  <>
                    <li>Focus on progressive overload</li>
                    <li>Eat sufficient protein (1.6-2.2g per kg)</li>
                    <li>Get adequate rest and recovery</li>
                  </>
                )}
                {profile.goal === 'Lose Weight' && (
                  <>
                    <li>Maintain a caloric deficit</li>
                    <li>Combine cardio with strength training</li>
                    <li>Stay consistent with your routine</li>
                  </>
                )}
                {profile.goal === 'Improve Endurance' && (
                  <>
                    <li>Gradually increase workout duration</li>
                    <li>Include interval training</li>
                    <li>Stay properly hydrated</li>
                  </>
                )}
                {profile.goal === 'General Fitness' && (
                  <>
                    <li>Mix cardio and strength training</li>
                    <li>Stay active throughout the week</li>
                    <li>Focus on overall health</li>
                  </>
                )}
                {profile.goal === 'Athletic Performance' && (
                  <>
                    <li>Sport-specific training</li>
                    <li>Focus on explosive movements</li>
                    <li>Prioritize recovery and nutrition</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        // Profile Edit Mode
        <div className="profile-edit">
          <form onSubmit={handleSave} className="profile-form">
            <div className="form-card">
              <h3 className="form-section-title">Personal Information</h3>
              
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="grid grid-2">
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    className="form-control"
                    value={profile.age}
                    onChange={handleChange}
                    placeholder="Age"
                    min="10"
                    max="100"
                  />
                </div>

                <div className="form-group">
                  <label>Weight (kg)</label>
                  <input
                    type="number"
                    name="weight"
                    className="form-control"
                    value={profile.weight}
                    onChange={handleChange}
                    placeholder="Weight"
                    min="30"
                    max="300"
                    step="0.1"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  name="height"
                  className="form-control"
                  value={profile.height}
                  onChange={handleChange}
                  placeholder="Height"
                  min="100"
                  max="250"
                />
              </div>
            </div>

            <div className="form-card">
              <h3 className="form-section-title">Fitness Goals</h3>
              
              <div className="form-group">
                <label>Primary Goal</label>
                <select
                  name="goal"
                  className="form-control"
                  value={profile.goal}
                  onChange={handleChange}
                >
                  {goals.map(goal => (
                    <option key={goal} value={goal}>{goal}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Experience Level</label>
                <select
                  name="experience"
                  className="form-control"
                  value={profile.experience}
                  onChange={handleChange}
                >
                  {experienceLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                💾 Save Profile
              </button>
              {profile.name && (
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Profile;
