# 📘 FitTrack - Technical Explanation

## Table of Contents
1. [Project Overview](#project-overview)
2. [State Management Strategy](#state-management-strategy)
3. [Component Architecture](#component-architecture)
4. [Data Flow](#data-flow)
5. [localStorage Implementation](#localstorage-implementation)
6. [Routing Strategy](#routing-strategy)
7. [Key Algorithms](#key-algorithms)
8. [Interview Preparation](#interview-preparation)

---

## Project Overview

FitTrack is a Single Page Application (SPA) built with React that helps users track their fitness journey. The app is completely frontend-based with no backend dependencies, using localStorage for data persistence.

### Core Technologies
- **React 18.2** - Functional components with Hooks
- **React Router DOM 6.21** - Client-side routing
- **Vite** - Modern build tool
- **Plain CSS** - Custom dark theme styling
- **localStorage API** - Data persistence

### Key Constraints Met
✅ Only useState and useEffect (no Context, Redux, or other state management)
✅ No backend or database
✅ No external UI libraries
✅ Clean, interview-ready code
✅ Mobile responsive design

---

## State Management Strategy

### Philosophy: Local State Only

Each component manages its own state using `useState`. There is NO global state management. Data sharing between components happens through:

1. **localStorage** - Persistent storage
2. **Props** - Parent-child communication
3. **Callbacks** - Child-parent communication

### State Examples

#### Dashboard Component
```javascript
const [todayWorkout, setTodayWorkout] = useState(null);
const [stats, setStats] = useState({
  totalWorkouts: 0,
  weeklyWorkouts: 0,
  currentStreak: 0
});
```
**Why?** Dashboard needs to display calculated statistics. These are derived from localStorage data.

#### Planner Component
```javascript
const [selectedDay, setSelectedDay] = useState('Monday');
const [selectedType, setSelectedType] = useState('Push');
const [exercises, setExercises] = useState([]);
const [plannedWorkouts, setPlannedWorkouts] = useState([]);
```
**Why?** Planner needs to track form inputs and the list of created workout plans.

#### Profile Component
```javascript
const [profile, setProfile] = useState({
  name: '', age: '', weight: '', height: '',
  goal: 'Build Muscle', experience: 'Beginner'
});
const [isEditing, setIsEditing] = useState(false);
```
**Why?** Profile needs to manage user data and toggle between view/edit modes.

### useEffect Usage

Every page component uses `useEffect` to load data on mount:

```javascript
useEffect(() => {
  loadDataFromLocalStorage();
}, []); // Empty dependency array = run once on mount
```

**Why empty dependency?** We only want to load data when the component first renders, not on every update.

---

## Component Architecture

### Component Hierarchy

```
App
├── Navbar (always visible)
└── Routes
    ├── Dashboard
    │   ├── StatCard (×4)
    │   └── WorkoutCard
    ├── Planner
    │   ├── ExerciseForm
    │   └── WorkoutCard (×N)
    ├── Logger
    │   └── WorkoutCard (×N)
    ├── Progress
    │   └── StatCard (×7)
    └── Profile
```

### Reusable Components

#### 1. StatCard
**Purpose:** Display a single statistic with icon, label, and value

**Props:**
- `icon` - Emoji or symbol
- `label` - Description
- `value` - The statistic
- `color` - Theme color variant

**Used in:** Dashboard, Progress

**Why reusable?** Same visual pattern for all statistics across the app.

#### 2. WorkoutCard
**Purpose:** Display workout details with exercises

**Props:**
- `workout` - Workout object
- `onComplete` - Callback to mark complete
- `onDelete` - Callback to delete
- `isCompleted` - Boolean flag

**Used in:** Dashboard, Planner, Logger

**Why reusable?** Workouts need to be displayed in multiple contexts with different actions.

#### 3. ExerciseForm
**Purpose:** Input form to add exercises

**Props:**
- `onAddExercise` - Callback with exercise data

**Used in:** Planner

**Why separate component?** Encapsulates form logic and validation.

#### 4. Navbar
**Purpose:** Navigation with active route highlighting

**No props** - Uses `useLocation` hook from React Router

**Why?** Standard navigation pattern for SPAs.

---

## Data Flow

### Example Flow: Creating a Workout Plan

1. **User fills form** → `Planner` component state updates
2. **User adds exercises** → `ExerciseForm` calls `onAddExercise` callback
3. **Callback updates** → `exercises` state in `Planner`
4. **User saves** → Data written to `localStorage`
5. **Component re-renders** → Shows updated list
6. **User navigates to Logger** → Reads same data from `localStorage`

### Example Flow: Logging a Workout

1. **Logger loads** → Reads `plannedWorkouts` from `localStorage`
2. **User clicks "Mark Complete"** → `handleCompleteWorkout` called
3. **Function adds to completedWorkouts** → Writes to `localStorage`
4. **Component re-renders** → Shows completion status
5. **User navigates to Dashboard** → Dashboard reads `completedWorkouts`
6. **Dashboard calculates stats** → Displays updated streak

### Why This Works Without Global State

Each page component loads the data it needs from localStorage when it mounts. When data changes, we:
1. Update localStorage
2. Update local component state
3. Component re-renders with new data

When user navigates to a different page, that page loads fresh data from localStorage.

---

## localStorage Implementation

### Storage Keys

```javascript
// Three main data stores
localStorage.setItem('plannedWorkouts', JSON.stringify(array));
localStorage.setItem('completedWorkouts', JSON.stringify(array));
localStorage.setItem('userProfile', JSON.stringify(object));
```

### Data Structures

#### Planned Workout
```javascript
{
  id: 1705318800000,           // Unique timestamp ID
  day: "Monday",                // Day of week
  type: "Push",                 // Workout type
  exercises: [                  // Array of exercises
    {
      name: "Bench Press",
      sets: 4,
      reps: 10
    }
  ]
}
```

#### Completed Workout
```javascript
{
  id: 1705318800000,           // Original workout ID
  day: "Monday",
  type: "Push",
  exercises: [...],
  completedAt: "2024-01-15T10:30:00.000Z"  // ISO timestamp
}
```

#### User Profile
```javascript
{
  name: "John Doe",
  age: "25",
  weight: "75",
  height: "180",
  goal: "Build Muscle",
  experience: "Intermediate"
}
```

### CRUD Operations

#### Create
```javascript
const newWorkout = { id: Date.now(), day, type, exercises };
const updated = [...existingWorkouts, newWorkout];
localStorage.setItem('plannedWorkouts', JSON.stringify(updated));
```

#### Read
```javascript
const stored = localStorage.getItem('plannedWorkouts');
const workouts = stored ? JSON.parse(stored) : [];
```

#### Update
```javascript
const updated = workouts.map(w => 
  w.id === targetId ? { ...w, ...newData } : w
);
localStorage.setItem('plannedWorkouts', JSON.stringify(updated));
```

#### Delete
```javascript
const updated = workouts.filter(w => w.id !== targetId);
localStorage.setItem('plannedWorkouts', JSON.stringify(updated));
```

---

## Routing Strategy

### React Router DOM Setup

```javascript
// App.jsx
<Router>
  <Navbar />
  <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/planner" element={<Planner />} />
    <Route path="/logger" element={<Logger />} />
    <Route path="/progress" element={<Progress />} />
    <Route path="/profile" element={<Profile />} />
  </Routes>
</Router>
```

### Navigation

Users navigate via:
1. **Navbar links** - `<Link to="/path">`
2. **Browser back/forward** - Handled automatically
3. **Direct URL** - Works in dev server

### Active Route Highlighting

```javascript
const location = useLocation();
const isActive = (path) => location.pathname === path;

<Link className={isActive('/') ? 'active' : ''} to="/">
  Dashboard
</Link>
```

---

## Key Algorithms

### 1. Streak Calculation

**Challenge:** Count consecutive days with workouts

```javascript
const calculateStreak = (completedWorkouts) => {
  // Sort by date (newest first)
  const sorted = [...completedWorkouts].sort((a, b) => 
    new Date(b.completedAt) - new Date(a.completedAt)
  );

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0); // Reset to start of day

  for (let workout of sorted) {
    const workoutDate = new Date(workout.completedAt);
    workoutDate.setHours(0, 0, 0, 0);
    
    // Calculate days difference
    const diffDays = Math.floor(
      (currentDate - workoutDate) / (1000 * 60 * 60 * 24)
    );
    
    // If workout is today or yesterday, increment streak
    if (diffDays <= 1) {
      streak++;
      currentDate = workoutDate;
    } else {
      break; // Gap found, stop counting
    }
  }

  return streak;
};
```

**Time Complexity:** O(n log n) due to sorting
**Space Complexity:** O(n) for the sorted copy

### 2. Weekly Progress Chart

**Challenge:** Calculate workouts per week for last 7 weeks

```javascript
const calculateWeeklyData = (workouts) => {
  const weeks = [];
  const now = new Date();

  for (let i = 6; i >= 0; i--) {
    // Calculate week boundaries
    const weekStart = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000);
    const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    // Count workouts in this week
    const count = workouts.filter(w => {
      const date = new Date(w.completedAt);
      return date >= weekStart && date < weekEnd;
    }).length;

    weeks.push({ week: `W${7 - i}`, count });
  }

  return weeks;
};
```

**Time Complexity:** O(7 * n) = O(n)
**Space Complexity:** O(7) = O(1)

### 3. Favorite Workout Type

**Challenge:** Find most frequently logged workout type

```javascript
const calculateFavoriteType = (workouts) => {
  const typeCounts = {};
  
  // Count occurrences
  workouts.forEach(workout => {
    typeCounts[workout.type] = (typeCounts[workout.type] || 0) + 1;
  });

  // Find maximum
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
```

**Time Complexity:** O(n)
**Space Complexity:** O(k) where k = number of unique types

### 4. BMI Calculation

**Challenge:** Calculate Body Mass Index

```javascript
const calculateBMI = (weight, height) => {
  if (!weight || !height) return 'N/A';
  
  const weightKg = parseFloat(weight);
  const heightM = parseFloat(height) / 100; // cm to m
  const bmi = (weightKg / (heightM * heightM)).toFixed(1);
  
  return bmi;
};

const getBMICategory = (bmi) => {
  if (bmi === 'N/A') return 'N/A';
  const value = parseFloat(bmi);
  
  if (value < 18.5) return 'Underweight';
  if (value < 25) return 'Normal';
  if (value < 30) return 'Overweight';
  return 'Obese';
};
```

**Time Complexity:** O(1)
**Space Complexity:** O(1)

---

## Interview Preparation

### Common Questions & Answers

#### Q: Why didn't you use Context API for state management?

**A:** "The project requirements specified to only use useState and useEffect. However, this is actually a good constraint because it keeps the component architecture simple. Each component is self-contained and loads its own data from localStorage. If this were to scale, I would introduce Context for shared state like user profile, but for this app size, localStorage acts as our 'global store.'"

#### Q: How would you add a backend to this application?

**A:** "I would:
1. Create API service functions to replace localStorage calls
2. Add a loading state for async operations
3. Implement error handling for network failures
4. Add authentication to protect user data
5. Keep the same component structure - only the data fetching layer changes

For example, instead of:
```javascript
const workouts = JSON.parse(localStorage.getItem('workouts'));
```

We'd have:
```javascript
const [workouts, setWorkouts] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchWorkouts()
    .then(data => setWorkouts(data))
    .finally(() => setLoading(false));
}, []);
```
"

#### Q: Why separate components and pages folders?

**A:** "This follows a common React pattern:
- **components/** - Reusable UI elements that don't represent full pages
- **pages/** - Route-level components that compose smaller components

This makes it clear which components are pages (match routes) vs which are reusable utilities. It also makes the codebase more maintainable as it grows."

#### Q: How do you prevent the progress page from recalculating on every render?

**A:** "The calculations happen in useEffect with an empty dependency array, so they only run once when the component mounts. The results are stored in state. If I needed to optimize further, I could use useMemo to memoize expensive calculations:

```javascript
const stats = useMemo(() => calculateStats(workouts), [workouts]);
```

But for this app size, it's not necessary."

#### Q: What happens if localStorage is full?

**A:** "I would wrap localStorage calls in try-catch blocks:

```javascript
try {
  localStorage.setItem('key', data);
} catch (e) {
  if (e.name === 'QuotaExceededError') {
    alert('Storage full! Please delete some old workouts.');
  }
}
```

I could also implement data cleanup - automatically removing old completed workouts after 6 months."

#### Q: How is this application accessible?

**A:** "Currently, it meets basic accessibility:
- Semantic HTML (nav, main, form elements)
- Keyboard navigation works (all buttons/links are focusable)
- Sufficient color contrast

To improve:
- Add aria-labels to icon-only buttons
- Add loading states with aria-live regions
- Ensure form inputs have associated labels (already done)
- Add skip-to-content link
- Test with screen reader"

#### Q: How would you test this application?

**A:** "I would add:

**Unit Tests** (Jest + React Testing Library):
```javascript
test('calculates streak correctly', () => {
  const workouts = [
    { completedAt: '2024-01-15' },
    { completedAt: '2024-01-14' },
    { completedAt: '2024-01-13' }
  ];
  expect(calculateStreak(workouts)).toBe(3);
});
```

**Integration Tests:**
- Test navigation between pages
- Test data persistence to localStorage
- Test form submissions

**E2E Tests** (Cypress):
- Create workout plan → Log workout → Check progress updates

**Manual Testing:**
- Browser compatibility
- Mobile responsiveness
- localStorage edge cases"

---

### Code Walkthrough Script

**For Dashboard:**
"Let me walk through the Dashboard component. It uses useState to manage the workout for today and stats. In useEffect, we load data from localStorage - getting both planned and completed workouts. We find today's workout by matching the day name. We calculate stats like streak using a helper function that sorts workouts by date and counts consecutive days. The component renders StatCards - reusable components we use throughout the app - and a WorkoutCard if there's a workout scheduled today."

**For Planner:**
"The Planner manages workout creation. It has form state for the selected day, type, and exercises array. The ExerciseForm is a child component that handles adding individual exercises - when the user submits, it calls the onAddExercise callback with the exercise data. The parent Planner adds it to the exercises array. When saving, we check if a workout already exists for that day and either update or create new. All data is immediately persisted to localStorage."

**For Streak Algorithm:**
"The streak calculation is interesting. We sort completed workouts newest first, then iterate through them comparing dates. We use the difference in days - if it's 0 or 1, the workout is consecutive, so we increment the streak. If there's a gap of more than 1 day, we break and return the streak. This handles edge cases like working out twice in one day or working out every other day."

---

### Performance Considerations

#### Current Optimizations
1. **Minimal re-renders** - State updates only when necessary
2. **No prop drilling** - Data loaded directly in each page
3. **Efficient array methods** - Using filter, map, find appropriately
4. **CSS animations** - Hardware-accelerated transforms

#### Potential Optimizations
1. **useMemo** for expensive calculations
2. **useCallback** for callback props
3. **Code splitting** with React.lazy
4. **Virtual scrolling** for long workout lists
5. **Debouncing** form inputs

---

This documentation provides everything needed to confidently explain and defend this project in a technical interview. The code demonstrates modern React patterns, clean architecture, and practical problem-solving skills.
