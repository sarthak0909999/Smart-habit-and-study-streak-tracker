import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Brain, 
  Coffee, 
  Sparkles, 
  Plus, 
  BookOpen, 
  Zap, 
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';

export const PomodoroTimer = ({ study, onCompleteFocusBlock, onAddStudyMinutes }) => {
  const [mode, setMode] = useState('focus'); // 'focus' | 'short' | 'long'
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(study.activeSubject || "Machine Learning & Algorithms");
  const [customSubjectInput, setCustomSubjectInput] = useState("");
  const [showSubjectInput, setShowSubjectInput] = useState(false);

  const timerRef = useRef(null);
  const subjectRef = useRef(selectedSubject);
  subjectRef.current = selectedSubject;

  const presets = {
    focus: { name: 'Deep Focus', minutes: 25, color: 'text-sage-deep dark:text-sage-mid', border: 'stroke-sage-deep dark:stroke-sage-mid' },
    short: { name: 'Short Break', minutes: 5, color: 'text-sage-deep dark:text-sage-mid', border: 'stroke-sage dark:stroke-sage-mid' },
    long: { name: 'Long Break', minutes: 15, color: 'text-charcoal/70 dark:text-ivory/70', border: 'stroke-stone dark:stroke-white/40' }
  };

  const initialTotalSeconds = presets[mode].minutes * 60;

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, mode]);

  const handleTimerComplete = () => {
    sounds.playBell();
    if (mode === 'focus') {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
      onCompleteFocusBlock(presets.focus.minutes, subjectRef.current);
    }
  };

  const switchMode = (newMode) => {
    sounds.playClick();
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(presets[newMode].minutes * 60);
  };

  const toggleTimer = () => {
    sounds.playClick();
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    sounds.playClick();
    setIsRunning(false);
    setTimeLeft(presets[mode].minutes * 60);
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // SVG circular progress calculation
  const progressPercent = ((initialTotalSeconds - timeLeft) / initialTotalSeconds) * 100;
  const strokeDashoffset = 100 - progressPercent;

  const subjects = [
    "Machine Learning & Algorithms",
    "Linear Algebra & Multivariable Calc",
    "Distributed Systems & Cloud",
    "Cognitive Neuroscience",
    "Academic Term Paper Research"
  ];

  return (
    <div id="pomodoro" className="bg-[#FAF9F5] dark:bg-[#1F221D] rounded-3xl p-6 sm:p-8 border border-charcoal/[0.08] dark:border-white/[0.08] shadow-card-soft">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        
        {/* Left / Info & Subject Selector */}
        <div className="w-full lg:w-1/2 space-y-6 text-left">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-sage-soft text-sage-deep dark:bg-sage/15 dark:text-sage-mid">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-charcoal dark:text-ivory">
                Active Pomodoro Focus Engine
              </h3>
              <p className="text-xs text-charcoal/60 dark:text-ivory/60">
                Scientifically proven 25/5 interval productivity for university academic stamina.
              </p>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex p-1.5 rounded-2xl bg-stone-soft dark:bg-white/[0.06] max-w-md">
            <button
              onClick={() => switchMode('focus')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                mode === 'focus' 
                  ? 'bg-[#FAF9F5] dark:bg-[#1F221D] text-sage-deep dark:text-sage-mid shadow-sm' 
                  : 'text-charcoal/60 dark:text-ivory/60 hover:text-charcoal dark:hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Deep Focus (25m)</span>
            </button>

            <button
              onClick={() => switchMode('short')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                mode === 'short' 
                  ? 'bg-[#FAF9F5] dark:bg-[#1F221D] text-sage-deep dark:text-sage-mid shadow-sm' 
                  : 'text-charcoal/60 dark:text-ivory/60 hover:text-charcoal dark:hover:text-white'
              }`}
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>Short Break (5m)</span>
            </button>

            <button
              onClick={() => switchMode('long')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                mode === 'long' 
                  ? 'bg-[#FAF9F5] dark:bg-[#1F221D] text-sage-deep dark:text-sage-mid shadow-sm' 
                  : 'text-charcoal/60 dark:text-ivory/60 hover:text-charcoal dark:hover:text-white'
              }`}
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>Long Break (15m)</span>
            </button>
          </div>

          {/* Current Focus Target Subject */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-charcoal/75 dark:text-ivory/75 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-sage-deep" />
                Target Course / Focus Topic:
              </span>
              <button 
                onClick={() => setShowSubjectInput(!showSubjectInput)}
                className="text-[11px] text-sage-deep dark:text-sage-mid hover:underline flex items-center gap-0.5"
              >
                <Plus className="w-3 h-3" />
                <span>{showSubjectInput ? "Choose List" : "Custom Course"}</span>
              </button>
            </label>

            {showSubjectInput ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Organic Chemistry Final Prep"
                  value={customSubjectInput}
                  onChange={(e) => setCustomSubjectInput(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-xl border border-charcoal/20 dark:border-white/[0.15] bg-stone-soft/60 dark:bg-white/[0.06] text-charcoal dark:text-ivory focus:outline-none focus:ring-2 focus:ring-sage-deep"
                />
                <button
                  onClick={() => {
                    if (customSubjectInput.trim()) {
                      setSelectedSubject(customSubjectInput.trim());
                      setCustomSubjectInput("");
                      setShowSubjectInput(false);
                      sounds.playClick();
                    }
                  }}
                  className="px-3 py-2 text-xs font-semibold rounded-xl bg-charcoal text-white hover:bg-sage-deep"
                >
                  Set
                </button>
              </div>
            ) : (
              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value);
                  sounds.playClick();
                }}
                className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-charcoal/20 dark:border-white/[0.15] bg-stone-soft/60 dark:bg-white/[0.06] text-charcoal dark:text-ivory focus:outline-none focus:ring-2 focus:ring-sage-deep"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            )}
          </div>

          {/* Daily Focus Block Tally */}
          <div className="p-4 rounded-2xl bg-stone-soft/60 dark:bg-white/[0.05] border border-charcoal/[0.06] dark:border-white/[0.08] flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-charcoal dark:text-ivory/85">
                Daily Focus Quota: {study.focusBlocksToday} of {study.dailyBlockTarget} Blocks
              </div>
              <div className="text-[11px] text-charcoal/60 dark:text-ivory/60">
                {study.totalMinutesToday} active study minutes logged today
              </div>
            </div>

            <button
              onClick={() => {
                sounds.playSuccess();
                confetti({ particleCount: 50, spread: 50 });
                onCompleteFocusBlock(25, selectedSubject);
              }}
              className="text-xs font-semibold text-sage-deep dark:text-sage-mid px-3 py-1.5 rounded-lg border border-sage/40 dark:border-sage/30 hover:bg-sage-soft dark:hover:bg-indigo-950 transition-colors"
              title="Manually log a completed 25m session"
            >
              + Quick Log Block
            </button>
          </div>
        </div>

        {/* Right / Circular Timer Visual Display */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            {/* Ambient Background Glow */}
            <div className={`absolute inset-4 rounded-full blur-2xl opacity-20 transition-all duration-700 ${
              mode === 'focus' ? 'bg-charcoal' : mode === 'short' ? 'bg-sage-deep' : 'bg-sage-deep'
            }`} />

            {/* SVG Countdown Ring */}
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
              {/* Background track */}
              <circle
                cx="50"
                cy="50"
                r="42"
                className="stroke-slate-100 dark:stroke-slate-800"
                strokeWidth="6"
                fill="none"
              />
              {/* Progress dynamic track */}
              <circle
                cx="50"
                cy="50"
                r="42"
                className={`transition-all duration-500 ${presets[mode].border}`}
                strokeWidth="6"
                strokeDasharray="264"
                strokeDashoffset={(strokeDashoffset / 100) * 264}
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            {/* Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className={`text-xs font-mono font-bold tracking-widest uppercase mb-1 ${presets[mode].color}`}>
                {presets[mode].name}
              </span>
              <span className="text-5xl sm:text-6xl font-extrabold text-charcoal dark:text-ivory font-mono tracking-tight">
                {formatTime(timeLeft)}
              </span>
              <span className="text-xs text-charcoal/60 dark:text-ivory/75 font-medium max-w-[170px] truncate mt-1">
                {selectedSubject}
              </span>
            </div>
          </div>

          {/* Timer Controls */}
          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={toggleTimer}
              className={`px-8 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg transition-all duration-300 flex items-center gap-2 transform active:scale-95 ${
                isRunning 
                  ? 'bg-sage-deep hover:bg-sage-deep shadow-card text-charcoal' 
                  : 'bg-charcoal hover:bg-sage-deep shadow-card'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4 fill-white" />
                  <span>Pause Focus</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Focus</span>
                </>
              )}
            </button>

            <button
              onClick={resetTimer}
              className="p-3.5 rounded-xl border border-charcoal/10 dark:border-white/[0.15] bg-stone-soft/60 dark:bg-white/[0.06] text-charcoal/60 dark:text-ivory/75 hover:bg-stone-soft dark:hover:bg-slate-700 transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
