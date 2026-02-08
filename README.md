# 🏋️ FitTrack - Fitness Tracker Web Application

A modern, feature-rich fitness tracking web application built with React. Track workouts, monitor progress, and achieve your fitness goals with a clean, dark-themed UI.

## 🚀 Features

### 1️⃣ Dashboard
- Real-time workout statistics
- Today's scheduled workout
- Weekly progress overview
- Random motivational quotes
- Current workout streak tracking

### 2️⃣ Workout Planner
- Create custom workout plans for each day
- Select workout types: Push, Pull, Legs, Cardio
- Add multiple exercises with sets and reps
- Edit existing workout plans
- Visual workout cards with icons

### 3️⃣ Workout Logger
- Log completed workouts
- Filter by: All, Today, Week, Month
- Track completion timestamps
- View workout history
- Delete workout logs

### 4️⃣ Progress Tracker
- Total workouts completed
- Weekly and monthly statistics
- Current and longest streaks
- Favorite workout type analysis
- Visual weekly progress chart
- Consistency insights
- Total exercises tracked

### 5️⃣ User Profile
- Personal information management
- BMI calculation
- Fitness goals setting
- Experience level tracking
- Goal-specific tips and recommendations

## 📁 Project Structure

\`\`\`
fitness-tracker/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation bar with routing
│   │   ├── Navbar.css
│   │   ├── StatCard.jsx            # Reusable statistics card
│   │   ├── StatCard.css
│   │   ├── WorkoutCard.jsx         # Workout display component
│   │   ├── WorkoutCard.css
│   │   ├── ExerciseForm.jsx        # Form to add exercises
│   │   └── ExerciseForm.css
│   ├── pages/
│   │   ├── Dashboard.jsx           # Main dashboard page
│   │   ├── Dashboard.css
│   │   ├── Planner.jsx             # Workout planning page
│   │   ├── Planner.css
│   │   ├── Logger.jsx              # Workout logging page
│   │   ├── Logger.css
│   │   ├── Progress.jsx            # Progress tracking page
│   │   ├── Progress.css
│   │   ├── Profile.jsx             # User profile page
│   │   └── Profile.css
│   ├── App.jsx                     # Main app component with routing
│   ├── App.css                     # Global app styles
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global CSS reset
├── index.html                      # HTML entry point
├── package.json                    # Project dependencies
├── vite.config.js                  # Vite configuration
└── README.md                       # Project documentation
\`\`\`

## 🛠️ Tech Stack

- **React 18.2** - UI library
- **React Router DOM 6.21** - Client-side routing
- **Vite 5.0** - Build tool and dev server
- **CSS3** - Styling with custom dark theme
- **localStorage** - Data persistence

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone or create the project**
\`\`\`bash
# If using the provided files
cd fitness-tracker
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install
\`\`\`

3. **Start development server**
\`\`\`bash
npm run dev
\`\`\`

4. **Open browser**
- Navigate to `http://localhost:3000`
- The app will automatically open in your default browser

5. **Build for production**
\`\`\`bash
npm run build
\`\`\`

## 💾 Data Management

### localStorage Structure

The app uses localStorage to persist data with the following keys:

1. **plannedWorkouts** - Array of workout plans
\`\`\`javascript
{
  id: 1234567890,
  day: "Monday",
  type: "Push",
  exercises: [
    { name: "Bench Press", sets: 4, reps: 10 }
  ]
}
\`\`\`

2. **completedWorkouts** - Array of logged workouts
\`\`\`javascript
{
  id: 1234567890,
  day: "Monday",
  type: "Push",
  exercises: [...],
  completedAt: "2024-01-15T10:30:00.000Z"
}
\`\`\`

3. **userProfile** - User information object
\`\`\`javascript
{
  name: "John Doe",
  age: "25",
  weight: "75",
  height: "180",
  goal: "Build Muscle",
  experience: "Intermediate"
}
\`\`\`

## 🎨 UI/UX Features

### Dark Mode Theme
- Custom CSS variables for consistent theming
- Dark background with high-contrast text
- Neon green accent color (#00ff88)
- Smooth transitions and hover effects

### Responsive Design
- Mobile-first approach
- Breakpoint at 768px
- Grid layouts that stack on mobile
- Touch-friendly buttons and controls

### Animations
- Fade-in animations for page loads
- Hover effects on cards
- Smooth transitions
- Growing bar chart animations

## 🔄 State Management

### useState Usage
Each component manages its own local state:
- Form inputs (controlled components)
- UI toggles (editing mode, filters)
- Data arrays (workouts, statistics)

### useEffect Usage
- Loading data from localStorage on mount
- Calculating derived statistics
- Setting random motivational quotes

### No Global State
- All state is component-local
- Data sharing happens through localStorage
- Parent-child communication via props

## 🎯 Key Features Explained

### Streak Calculation
Tracks consecutive days with workouts:
- Compares workout dates
- Counts days with max 1-day gaps
- Updates on each new workout log

### BMI Calculation
Automatic calculation in Profile:
\`\`\`javascript
BMI = weight(kg) / (height(m))²
\`\`\`

### Weekly Progress Chart
- Shows last 7 weeks of activity
- CSS-based bar chart (no libraries)
- Animated bar growth
- Responsive design

### Workout Filtering
Logger page allows filtering by:
- All time
- Today
- Last 7 days
- Last 30 days

## 🎤 Interview Talking Points

### Architecture Decisions
1. **Component-based design** - Reusable, maintainable components
2. **localStorage for persistence** - No backend needed, works offline
3. **React Router** - Client-side routing for SPA experience
4. **CSS Modules** - Scoped styles prevent conflicts

### Performance Optimizations
1. **Minimal re-renders** - useState only where needed
2. **Efficient filtering** - Array methods with early returns
3. **CSS animations** - Hardware-accelerated transforms
4. **Lazy calculations** - Compute only when needed

### Scalability Considerations
1. **Easy to add backend** - localStorage can be replaced with API calls
2. **Component modularity** - Easy to extend or modify features
3. **Clear separation** - Pages, components, and utilities are separated
4. **Type-ready** - Can easily add TypeScript

### Code Quality
1. **Meaningful names** - Clear variable and function names
2. **Comments** - Explaining complex logic
3. **Consistent formatting** - Following React best practices
4. **DRY principle** - Reusable components and functions

## 🐛 Common Issues & Solutions

### Issue: Data not persisting
**Solution:** Check browser's localStorage is enabled

### Issue: Routing not working after refresh
**Solution:** Vite dev server handles this automatically. In production, configure server for SPA routing.

### Issue: Charts not displaying
**Solution:** Ensure there's workout data in localStorage

## 🚀 Future Enhancements

Potential features to add:
- [ ] Export data to CSV
- [ ] Import workout templates
- [ ] Dark/Light mode toggle
- [ ] Exercise library with images
- [ ] Rest timer during workouts
- [ ] Nutrition tracking
- [ ] Social sharing
- [ ] Progressive Web App (PWA)
- [ ] Backend integration
- [ ] User authentication

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a frontend portfolio project demonstrating React skills, state management, and modern web development practices.

---

**Happy Tracking! 💪**
