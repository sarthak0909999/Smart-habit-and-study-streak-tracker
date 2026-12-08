import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { 
  loadStoredData, 
  saveStoredData, 
  resetStoredData, 
  initialStudentData 
} from './utils/storage';
import { sounds } from './utils/soundEffects';

// Components
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DashboardOverview } from './components/DashboardOverview';
import { PomodoroTimer } from './components/PomodoroTimer';
import { AcademicHabits } from './components/AcademicHabits';
import { FitnessTracker } from './components/FitnessTracker';
import { NutritionTracker } from './components/NutritionTracker';
import { AnalyticsSection } from './components/AnalyticsSection';
import { CampusLeaderboard } from './components/CampusLeaderboard';
import { StudentProfileModal } from './components/StudentProfileModal';
import { Footer } from './components/Footer';

export default function App() {
  const [data, setData] = useState(() => loadStoredData());
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('smart_life_theme');
      return saved ? saved === 'dark' : false;
    } catch {
      return false;
    }
  });
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('smart_life_sound');
      return saved ? saved === 'on' : false;
    } catch {
      return false;
    }
  });
  const [leaderboardFilter, setLeaderboardFilter] = useState('today');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [notification, setNotification] = useState(null);
  const [notificationLog, setNotificationLog] = useState([]);
  const toastTimerRef = useRef(null);
  const [toastPaused, setToastPaused] = useState(false);

  const isDemoData = useMemo(() => JSON.stringify(data) === JSON.stringify(initialStudentData), [data]);

  // Sync state to LocalStorage (existing DB untouched)
  useEffect(() => {
    saveStoredData(data);
  }, [data]);

  // Theme toggle (separate preference key; does not touch student data)
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDarkMode);
    try {
      localStorage.setItem('smart_life_theme', isDarkMode ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }, [isDarkMode]);

  useEffect(() => {
    sounds.toggleSound(soundEnabled);
    try {
      localStorage.setItem('smart_life_sound', soundEnabled ? 'on' : 'off');
    } catch {
      /* ignore */
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (notification && !toastPaused) {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => setNotification(null), 3500);
    }
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [notification, toastPaused]);

  const showNotification = (msg) => {
    setNotification(msg);
    setNotificationLog((prev) => [`${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · ${msg}`, ...prev].slice(0, 5));
  };

  // Calculate overall completion percentage
  const calculateOverallProgress = () => {
    // 1. Habits (35%)
    const completedHabits = data.habits.filter(h => h.completed).length;
    const totalHabits = data.habits.length;
    const habitScore = totalHabits > 0 ? (completedHabits / totalHabits) * 35 : 0;

    // 2. Study Blocks (25%)
    const studyScore = Math.min(25, (data.study.focusBlocksToday / data.study.dailyBlockTarget) * 25);

    // 3. Fitness: Steps & Workouts (20%)
    const stepRatio = Math.min(1, data.fitness.stepsToday / data.fitness.stepGoal);
    const workoutRatio = data.fitness.workouts.length > 0 ? 1 : 0;
    const fitnessScore = (stepRatio * 0.6 + workoutRatio * 0.4) * 20;

    // 4. Nutrition: Protein & Calories (20%)
    const totalProtein = data.nutrition.meals.reduce((sum, m) => sum + (m.protein || 0), 0);
    const totalCal = data.nutrition.meals.reduce((sum, m) => sum + (m.calories || 0), 0);
    const proteinRatio = Math.min(1, totalProtein / data.nutrition.proteinGoal);
    const calRatio = Math.min(1, totalCal / data.nutrition.calorieGoal);
    const nutritionScore = (proteinRatio * 0.6 + calRatio * 0.4) * 20;

    return Math.round(habitScore + studyScore + fitnessScore + nutritionScore);
  };

  const overallProgress = useMemo(() => calculateOverallProgress(), [data]);

  const LEADERBOARD_FILTERS = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'all', label: 'All-Time' },
  ];

  const formatSteps = (s) => {
    const n = Math.round(Number(s) || 0);
    if (n >= 1e6) return `${(n / 1e6).toFixed(1)}m`;
    if (n >= 1e3) return `${(n / 1e3).toFixed(0)}k`;
    return String(n);
  };

  const dynamicLeaderboard = useMemo(() => {
    const stepSum = data.analytics?.stepHistory?.reduce((a, b) => a + b, 0) ?? 0;
    const list = data.leaderboard.map((u) => ({ ...u }));
    const userEntry = list.find((u) => u.isUser);
    if (userEntry) {
      userEntry.steps =
        leaderboardFilter === 'week'
          ? stepSum
          : leaderboardFilter === 'today'
          ? data.fitness.stepsToday
          : userEntry.steps ?? 0;
    }
    list.forEach((u) => {
      u.stepsFormatted = formatSteps(u.steps ?? 0);
    });
    list.sort((a, b) => (b.steps ?? 0) - (a.steps ?? 0));
    list.forEach((u, i) => {
      u.rank = i + 1;
    });
    return list;
  }, [data.leaderboard, data.fitness.stepsToday, leaderboardFilter, data.analytics?.stepHistory]);

  // Streak & Grace Shield Handler
  const handleToggleGraceShield = () => {
    setData((prev) => {
      const isCurrentlyActive = prev.streakEngine.shieldActive;
      const nextActive = !isCurrentlyActive;
      
      let nextAvailable = prev.streakEngine.graceDaysAvailable;
      let nextUsed = prev.streakEngine.graceDaysUsed;

      if (nextActive) {
        if (nextAvailable > 0) {
          nextAvailable -= 1;
          nextUsed += 1;
          showNotification("🛡️ Grace Shield activated! Your streak is safely frozen today.");
        } else {
          showNotification("⚠️ No Grace Day shields remaining this month.");
          return prev;
        }
      } else {
        nextAvailable += 1;
        nextUsed = Math.max(0, nextUsed - 1);
        showNotification("🛡️ Grace Shield disengaged.");
      }

      return {
        ...prev,
        streakEngine: {
          ...prev.streakEngine,
          shieldActive: nextActive,
          graceDaysAvailable: nextAvailable,
          graceDaysUsed: nextUsed
        }
      };
    });
  };

  // Pomodoro Focus Completion
  const handleCompleteFocusBlock = (minutes, subject) => {
    setData((prev) => {
      const newBlocks = prev.study.focusBlocksToday + 1;
      const newMins = prev.study.totalMinutesToday + minutes;
      showNotification(`🎉 25m Focus Block Recorded for "${subject}"!`);

      return {
        ...prev,
        study: {
          ...prev.study,
          focusBlocksToday: newBlocks,
          totalMinutesToday: newMins,
          activeSubject: subject
        }
      };
    });
  };

  // Habits Handlers
  const handleToggleHabit = (id) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id === id) {
          const nextState = !h.completed;
          return {
            ...h,
            completed: nextState,
            streak: nextState ? h.streak + 1 : Math.max(0, h.streak - 1)
          };
        }
        return h;
      })
    }));
  };

  const handleAddHabit = (newHabit) => {
    setData((prev) => ({
      ...prev,
      habits: [
        {
          id: `h-${Date.now()}`,
          ...newHabit,
          completed: false,
          streak: 1
        },
        ...prev.habits
      ]
    }));
    showNotification(`Academic Task "${newHabit.title}" created.`);
  };

  const handleDeleteHabit = (id) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== id)
    }));
    showNotification("Task removed.");
  };

  // Fitness Handlers
  const handleAddSteps = (amount) => {
    setData((prev) => ({
      ...prev,
      fitness: {
        ...prev.fitness,
        stepsToday: prev.fitness.stepsToday + amount
      }
    }));
    showNotification(`+${amount.toLocaleString()} steps logged!`);
  };

  const handleSetSteps = (value) => {
    const next = Math.max(0, Math.floor(Number(value) || 0));
    setData((prev) => ({
      ...prev,
      fitness: { ...prev.fitness, stepsToday: next }
    }));
    showNotification(`Steps updated to ${next.toLocaleString()}`);
  };

  const handleLogIotSteps = (payload) => {
    const steps = Math.max(0, Math.floor(Number(payload.steps) || 0));
    const entry = {
      id: `iot-${Date.now()}`,
      deviceName: payload.deviceName || 'Unknown device',
      deviceId: payload.deviceId || 'iot-device',
      steps,
      timestamp: payload.timestamp || new Date().toISOString()
    };
    setData((prev) => ({
      ...prev,
      fitness: {
        ...prev.fitness,
        stepsToday: prev.fitness.stepsToday + steps,
        iotStepsLog: [entry, ...prev.fitness.iotStepsLog]
      }
    }));
    showNotification(`IoT steps logged: +${steps.toLocaleString()} from ${entry.deviceName}`);
  };

  const handleLogWorkout = (workout) => {
    setData((prev) => ({
      ...prev,
      fitness: {
        ...prev.fitness,
        workoutMinutesToday: prev.fitness.workoutMinutesToday + workout.duration,
        workouts: [{ id: `w-${Date.now()}`, ...workout }, ...prev.fitness.workouts]
      }
    }));
    showNotification(`Workout "${workout.name}" logged successfully!`);
  };

  const handleDeleteWorkout = (id) => {
    setData((prev) => {
      const target = prev.fitness.workouts.find((w) => w.id === id);
      return {
        ...prev,
        fitness: {
          ...prev.fitness,
          workoutMinutesToday: Math.max(0, prev.fitness.workoutMinutesToday - (target?.duration || 0)),
          workouts: prev.fitness.workouts.filter((w) => w.id !== id)
        }
      };
    });
  };

  const handleUpdateWorkout = (id, updated) => {
    setData((prev) => {
      const target = prev.fitness.workouts.find((w) => w.id === id);
      if (!target) return prev;
      return {
        ...prev,
        fitness: {
          ...prev.fitness,
          workoutMinutesToday: Math.max(0, prev.fitness.workoutMinutesToday - (target.duration || 0) + (updated.duration || 0)),
          workouts: prev.fitness.workouts.map((w) => (w.id === id ? { ...w, ...updated } : w))
        }
      };
    });
    showNotification(`Workout "${updated.name}" updated.`);
  };

  // Nutrition Handlers
  const handleAddMeal = (meal) => {
    setData((prev) => ({
      ...prev,
      nutrition: {
        ...prev.nutrition,
        meals: [{ id: `m-${Date.now()}`, ...meal }, ...prev.nutrition.meals]
      }
    }));
    showNotification(`Logged "${meal.name}" (${meal.protein}g protein).`);
  };

  const handleDeleteMeal = (id) => {
    setData((prev) => ({
      ...prev,
      nutrition: {
        ...prev.nutrition,
        meals: prev.nutrition.meals.filter((m) => m.id !== id)
      }
    }));
  };

  // Demo Presentation Reset
  const handleResetDemoData = () => {
    const fresh = resetStoredData();
    setData({ ...fresh });
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.5 }
    });
    showNotification("✨ Academic Presentation Demo Data Reloaded!");
  };

  const handleUpdateProfile = (newProfile) => {
    setData((prev) => ({
      ...prev,
      profile: newProfile
    }));
    showNotification("Student profile updated.");
  };

  const scrollToDashboard = () => {
    const el = document.getElementById('dashboard');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('dashboard-title')?.focus({ preventScroll: true });
    }
  };

  const totalProteinLogged = data.nutrition.meals.reduce((acc, m) => acc + (m.protein || 0), 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] dark:bg-[#080A0D] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      
      {/* Nav bar overlays the hero on first view */}
      <Navbar
        streakCount={data.streakEngine.currentStreak}
        graceDays={data.streakEngine.graceDaysAvailable}
        overallProgress={overallProgress}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onResetDemoData={handleResetDemoData}
        onOpenProfile={() => setProfileModalOpen(true)}
        profile={data.profile}
      />

      {/* Hero */}
      <HeroSection
        onExplore={scrollToDashboard}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />

      {/* Toast Notification — announced, pausable, with recent-action log */}
      <div
        className="fixed bottom-6 right-6 z-50 flex w-[min(22rem,calc(100vw-3rem))] flex-col items-stretch gap-2"
        role="status"
        aria-live="polite"
        aria-atomic="false"
        onMouseEnter={() => setToastPaused(true)}
        onMouseLeave={() => setToastPaused(false)}
      >
        {notification && (
          <div className="px-4 py-3 rounded-xl bg-charcoal text-ivory border border-sage/50 shadow-card dark:shadow-card-dark text-sm font-semibold flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sage-mid shrink-0" />
            <span className="flex-1">{notification}</span>
            <button
              type="button"
              onClick={() => setToastPaused((p) => !p)}
              aria-pressed={toastPaused}
              aria-label={toastPaused ? 'Resume auto-dismiss' : 'Pause auto-dismiss'}
              className="shrink-0 min-h-11 min-w-11 -my-2 -mr-2 inline-flex items-center justify-center rounded-lg font-mono text-[11px] uppercase tracking-wider text-ivory/70 hover:text-ivory"
            >
              {toastPaused ? 'Resume' : 'Hold'}
            </button>
          </div>
        )}
        {notificationLog.length > 0 && (
          <div className="px-3 py-2 rounded-xl bg-ivory/95 dark:bg-[#1F221D]/95 border border-charcoal/10 dark:border-white/10 text-[11px] font-mono text-charcoal/70 dark:text-ivory/70 shadow-card space-y-1">
            <div className="text-[10px] uppercase tracking-[0.14em] text-charcoal/45 dark:text-ivory/45 mb-1">Recent actions</div>
            {notificationLog.slice(0, 3).map((entry, i) => (
              <div key={`${entry}-${i}`} className="truncate">{entry}</div>
            ))}
          </div>
        )}
      </div>

      {/* Main Tracking Dashboard Body */}
      <main className="flex-1 space-y-12 pb-16 bg-ivory dark:bg-charcoal">
        
        {/* Core Section 2: Dashboard Overview & Streak Engine */}
        <DashboardOverview
          streakEngine={data.streakEngine}
          onToggleGraceShield={handleToggleGraceShield}
          overallProgress={overallProgress}
          study={data.study}
          habits={data.habits}
          fitness={data.fitness}
          nutrition={data.nutrition}
          profile={data.profile}
          onOpenProfile={() => setProfileModalOpen(true)}
        />

        {/* Core Section 3: Study Planner & Productivity Tracker */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <PomodoroTimer
            study={data.study}
            onCompleteFocusBlock={handleCompleteFocusBlock}
          />

          <AcademicHabits
            habits={data.habits}
            onToggleHabit={handleToggleHabit}
            onAddHabit={handleAddHabit}
            onDeleteHabit={handleDeleteHabit}
          />
        </div>

        {/* Core Section 4: Fitness & Workout Goals */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FitnessTracker
            fitness={data.fitness}
            analytics={data.analytics}
            streakEngine={data.streakEngine}
            onAddSteps={handleAddSteps}
            onSetSteps={handleSetSteps}
            onLogWorkout={handleLogWorkout}
            onDeleteWorkout={handleDeleteWorkout}
            onUpdateWorkout={handleUpdateWorkout}
            onLogIotSteps={handleLogIotSteps}
          />
        </div>

        {/* Core Section 5: Diet & Nutrition Monitor */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NutritionTracker
            nutrition={data.nutrition}
            onAddMeal={handleAddMeal}
            onDeleteMeal={handleDeleteMeal}
          />
        </div>

        {/* Core Section 6: Analytics & Charts */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnalyticsSection
            analytics={data.analytics}
            streakEngine={data.streakEngine}
          />
        </div>

        {/* Campus Leaderboard (Homage to Reference Image) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CampusLeaderboard
            leaderboard={dynamicLeaderboard}
            filter={leaderboardFilter}
            setFilter={setLeaderboardFilter}
          />
        </div>

      </main>

      {/* Student Profile Modal */}
      <StudentProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        profile={data.profile}
        onUpdateProfile={handleUpdateProfile}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}
