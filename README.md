# Smart habit and study streak tracker

A modern, responsive, high-performance web application designed for university students to manage their daily academic routines, Pomodoro study sessions, fitness goals, and high-protein nutrition.

---

## 🚀 Live Demo & Quick Start

### 1. Requirements
- Node.js (v18 or higher)
- npm or pnpm

### 2. Run Development Server
```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Run Production Preview
```bash
npm run preview -- --port 5173 --host
```

---

## 🎨 Design System & Palette

- **Theme**: Luxury Dark Obsidian (`#07090E` / `#090D16` / `#111827`)
- **Primary / Focus**: Deep Indigo (`#4F46E5`)
- **Success / Streaks**: Emerald Green (`#10B981`)
- **Grace-Day Shields / Alerts**: Warm Amber (`#F59E0B`)

---

## 📱 Features

1. **Cinematic Hero Section**:
   - Full-screen runner photograph served locally at 720, 1200 and 1800px (`public/hero-720.jpg`, `hero-1200.jpg`, `hero-1800.jpg`) with a poster gradient fallback.
   - Headline: **"Build the day. Keep the streak."** with a one-line explanation of grace days.
   - Two in-page links: **"Open your dashboard"** and **"Go to focus timer"**, plus a sound toggle.
   - Live stat rail shows streak, focus blocks, steps and protein, labelled as a sample day until you log your own data.

2. **Streak Engine & Grace-Day Concept**:
   - Visual flame counter (14-day streak).
   - 7-day consistency calendar.
   - **Grace-Day Shield Freeze** to protect streaks during midterm exams and illness without resetting counters.

3. **Active Pomodoro Focus Engine**:
   - 25m Focus, 5m Short Break, and 15m Long Break intervals.
   - Course subject selector with custom topic addition.
   - Circular SVG progress ring with synthesized Web Audio chimes and confetti bursts.

4. **Academic Checklist**:
   - Syllabus revision, problem sets, textbook reading, and exam prep.
   - Filterable by Academic, Reading, Health, and Mindset.
   - Streak counters per habit and full localStorage persistence.

5. **Fitness & Movement Tracker**:
   - Step counter ring against a 10,000 steps goal.
   - **+500**, **+1,000**, and **+2,500** quick-add step buttons.
   - Active exercise logger with session duration, sets, and calorie burn estimates.

6. **Diet & Nutrition Monitor**:
   - Daily calorie intake vs. 2,300 kcal target.
   - Macronutrient breakdown chips (Proteins, Carbs, Healthy Fats).
   - 1-click recipe catalog (*Spicy Thai Seafood, Lemon-Herb Butter Salmon, Whey Oats, Avocado Egg Bowl*) and custom meal builder.

7. **Weekly Performance Analytics**:
   - 7-day interactive bar charts for Study Hours, Steps, and Nutrition Adherence.
   - Tooltips, baseline targets, and consistency scores.

8. **Campus Podium Leaderboard**:
   - 3-tiered podium with animated crowns (1st, 2nd, 3rd) and a ranked campus table highlighting the current student.

9. **Presentation Mode**:
   - 1-click **"Demo State"** reset in the navigation bar to easily showcase the app during live academic presentations.

---

## 📂 Project Structure

```
smart-habit-study-streak-tracker/
├── index.html                  # HTML entry point with dark mode config
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Custom color definitions and glow utilities
├── vite.config.js              # Vite bundler configuration
├── public/
│   ├── hero-video.mp4          # High-framerate hero video
│   └── hero-bg.jpg             # High-res poster assets
└── src/
    ├── App.jsx                 # Application state and event handlers
    ├── main.jsx                # React root mount
    ├── index.css               # Dark theme styles & glassmorphism
    ├── utils/
    │   ├── soundEffects.js     # Web Audio API sound generator
    │   └── storage.js          # LocalStorage sync & default student data
    └── components/
        ├── HeroSection.jsx         # Video showcase and action bar
        ├── Navbar.jsx              # Navigation, sound & demo buttons
        ├── DashboardOverview.jsx   # Metrics, streak & grace-day cards
        ├── PomodoroTimer.jsx       # 25/5/15 Pomodoro focus timer
        ├── AcademicHabits.jsx      # Daily study tasks checklist
        ├── FitnessTracker.jsx      # Step counter & workout logger
        ├── NutritionTracker.jsx    # Macro cards & student meal library
        ├── AnalyticsSection.jsx    # 7-day interactive bar charts
        ├── CampusLeaderboard.jsx   # Podium pedestals & student rankings
        ├── StudentProfileModal.jsx # Profile edit drawer
        └── Footer.jsx              # Minimalist SaaS footer
```

© 2026 Smart habit and study streak tracker — Built for University Academic Presentations.
