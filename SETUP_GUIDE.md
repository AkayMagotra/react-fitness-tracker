# 🚀 Quick Setup Guide

## Prerequisites
Make sure you have installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

Check your versions:
```bash
node --version  # Should be v16 or higher
npm --version   # Should be 7 or higher
```

## Installation Steps

### 1. Navigate to Project Directory
```bash
cd fitness-tracker
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- React 18.2
- React DOM 18.2
- React Router DOM 6.21
- Vite 5.0
- Development dependencies

**Expected output:** A `node_modules` folder will be created with all dependencies.

### 3. Start Development Server
```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.8  ready in 350 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### 4. Open in Browser
- Vite should automatically open your browser to `http://localhost:3000`
- If not, manually navigate to the URL shown in your terminal

### 5. Start Using the App!

#### First Steps:
1. **Go to Profile** - Set up your user profile first
2. **Go to Planner** - Create your first workout plan
3. **Go to Logger** - Mark your workout as complete
4. **Check Dashboard** - See your stats update
5. **View Progress** - Check your weekly progress chart

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server at http://localhost:3000 with hot module replacement (HMR).

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally before deployment.

## Project Structure After Setup

```
fitness-tracker/
├── node_modules/          # Dependencies (created after npm install)
├── dist/                  # Production build (created after npm run build)
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── package-lock.json     # Created after npm install
├── vite.config.js
└── README.md
```

## Troubleshooting

### Issue: `npm install` fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Try again
npm install
```

### Issue: Port 3000 already in use
**Solution:** Either:
1. Stop the process using port 3000
2. Or modify `vite.config.js`:
```javascript
server: {
  port: 3001,  // Change to different port
  open: true
}
```

### Issue: Browser doesn't open automatically
**Solution:** Manually open `http://localhost:3000` in your browser

### Issue: Hot reload not working
**Solution:**
1. Check if you're editing files inside the `src` folder
2. Save the file (Ctrl+S / Cmd+S)
3. Check terminal for error messages

### Issue: localStorage data persists after testing
**Solution:**
```javascript
// Open browser console and run:
localStorage.clear();
```
Then refresh the page.

## Testing the Application

### Manual Testing Checklist

1. **Profile Page**
   - [ ] Fill in profile information
   - [ ] Save profile
   - [ ] Edit profile
   - [ ] Check BMI calculation

2. **Planner Page**
   - [ ] Select a day
   - [ ] Choose workout type
   - [ ] Add multiple exercises
   - [ ] Save workout
   - [ ] Edit existing workout
   - [ ] Delete workout

3. **Logger Page**
   - [ ] See planned workouts
   - [ ] Mark workout as complete
   - [ ] Filter by time period
   - [ ] Delete workout log

4. **Dashboard**
   - [ ] View stats
   - [ ] See today's workout
   - [ ] Check motivational quote
   - [ ] Complete workout from dashboard

5. **Progress Page**
   - [ ] View total workouts
   - [ ] Check current streak
   - [ ] See weekly chart
   - [ ] View insights

### Browser Compatibility Testing

Test in these browsers:
- [ ] Chrome (recommended)
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Mobile Testing

Test on:
- [ ] iPhone (Safari)
- [ ] Android (Chrome)
- [ ] Tablet (any browser)

To test mobile view in desktop:
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M / Cmd+Shift+M)
3. Select mobile device from dropdown

## Production Deployment

### Build the App
```bash
npm run build
```

This creates a `dist` folder with optimized files.

### Deployment Options

#### Option 1: Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

#### Option 2: Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

#### Option 3: GitHub Pages
Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/fitness-tracker",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

Install gh-pages:
```bash
npm install --save-dev gh-pages
npm run deploy
```

#### Option 4: Any Static Host
Simply upload the contents of the `dist` folder to:
- AWS S3
- Firebase Hosting
- Surge
- Render
- Any web server

## localStorage Data Structure

The app stores data in browser's localStorage with these keys:

### View stored data:
Open browser console (F12) and run:
```javascript
// View all data
console.log('Planned:', localStorage.getItem('plannedWorkouts'));
console.log('Completed:', localStorage.getItem('completedWorkouts'));
console.log('Profile:', localStorage.getItem('userProfile'));

// Clear all data
localStorage.clear();
```

## Development Tips

### Adding New Features
1. Create component in `src/components/` or page in `src/pages/`
2. Import and use in parent component
3. Add route in `App.jsx` if it's a new page
4. Update navigation in `Navbar.jsx`

### Styling
- Global styles: `App.css`
- Component styles: Create matching `.css` file
- CSS variables are defined in `App.css` (e.g., `var(--accent-primary)`)

### State Management
- Use `useState` for component-local state
- Use `useEffect` to load data on mount
- Store persistent data in localStorage

### Debugging
```javascript
// Add console logs in component
useEffect(() => {
  const data = localStorage.getItem('plannedWorkouts');
  console.log('Loaded workouts:', data);
}, []);
```

## Next Steps

After successful setup:
1. ✅ Explore the codebase
2. ✅ Read README.md for features overview
3. ✅ Read PROJECT_EXPLANATION.md for technical details
4. ✅ Try modifying components
5. ✅ Add your own features

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review the README.md
3. Check browser console for errors (F12)
4. Verify Node.js and npm versions

---

**Ready to start? Run `npm install` then `npm run dev`!** 🏃‍♂️
