import React, { useState, useEffect, useRef } from 'react';
import {
  Dumbbell,
  Footprints,
  Flame,
  Plus,
  Phone,
  Timer,
  TrendingUp,
  Activity,
  Zap,
  Trash2,
  Pencil,
  Check,
  ChevronDown,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const workoutTypes = [
  'Strength & Gym',
  'Running / Cardio',
  'HIIT & Circuit',
  'Yoga & Mobility',
  'Swimming',
  'Calisthenics',
];

export const FitnessTracker = ({ fitness, analytics, streakEngine, onAddSteps, onSetSteps, onLogWorkout, onDeleteWorkout, onUpdateWorkout, onLogIotSteps }) => {
  const [showWorkoutForm, setShowWorkoutForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [workoutType, setWorkoutType] = useState('Strength & Gym');
  const [workoutName, setWorkoutName] = useState('');
  const [duration, setDuration] = useState(45);
  const [intensity, setIntensity] = useState('High');
  const [sets, setSets] = useState(12);
  const [reps, setReps] = useState(12);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState(6);
  const [animatedPercent, setAnimatedPercent] = useState(0);
  const [iotModalOpen, setIotModalOpen] = useState(false);
  const [iotDeviceName, setIotDeviceName] = useState('');
  const [iotDeviceId, setIotDeviceId] = useState('');
  const [iotSteps, setIotSteps] = useState('');
  const [iotTimestamp, setIotTimestamp] = useState(new Date().toISOString().slice(0, 16));
  const [editableSteps, setEditableSteps] = useState('');
  const nameInputRef = useRef(null);
  const autoCloseRef = useRef(null);

  const goal = Math.max(1, fitness.stepGoal || 10000);
  const exactPercent = (fitness.stepsToday / goal) * 100;
  const cappedPercent = Math.min(100, exactPercent);
  const overBy = Math.max(0, fitness.stepsToday - goal);
  const estimatedKm = (fitness.stepsToday * 0.00075).toFixed(1);
  const estimatedStepKcal = Math.round(fitness.stepsToday * 0.04);
  const totalDuration = fitness.workouts.reduce((acc, w) => acc + (w.duration || 0), 0);
  const activeMinutes = fitness.workoutMinutesToday ?? totalDuration;
  const activeGoal = fitness.workoutGoalMins || 60;
  const activePercent = Math.min(100, Math.round((activeMinutes / activeGoal) * 100));

  const weekDays = analytics?.weekDays || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const stepHistory = analytics?.stepHistory || [];
  const workoutMins = analytics?.workoutMins || [];
  const weeklyStepAvg = stepHistory.length ? Math.round(stepHistory.reduce((a, b) => a + b, 0) / stepHistory.length) : fitness.stepsToday;
  const weeklyWorkoutHours = (workoutMins.reduce((a, b) => a + b, 0) / 60).toFixed(1);
  const bestStepIndex = stepHistory.length ? stepHistory.indexOf(Math.max(...stepHistory)) : 6;
  const maxWorkoutMins = Math.max(60, ...workoutMins, 1);

  // Ring entrance: animate from 0 to the capped value once on mount / goal change.
  useEffect(() => {
    if (prefersReducedMotion()) {
      setAnimatedPercent(cappedPercent);
      return undefined;
    }
    setAnimatedPercent(0);
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimatedPercent(cappedPercent));
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitness.stepGoal]);

  // Auto-close workout form after 4s so it never stays open forever.
  useEffect(() => {
    if (showWorkoutForm) {
      autoCloseRef.current = setTimeout(() => {
        setShowWorkoutForm(false);
        resetForm();
      }, 4000);
    } else {
      if (autoCloseRef.current) clearTimeout(autoCloseRef.current);
    }
    return () => {
      if (autoCloseRef.current) clearTimeout(autoCloseRef.current);
    };
  }, [showWorkoutForm]);

  const circumference = 2 * Math.PI * 42;
  const dashOffset = circumference - (animatedPercent / 100) * circumference;

  const handleStepAdd = (amount) => {
    sounds.playClick();
    onAddSteps(amount);
    if (fitness.stepsToday + amount >= goal && fitness.stepsToday < goal && !prefersReducedMotion()) {
      sounds.playSuccess();
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 }, colors: ['#8D9B83', '#171916', '#D9D5CB'] });
    }
  };

  const handleSetManualSteps = (e) => {
    e.preventDefault();
    const value = Math.max(0, Math.floor(Number(editableSteps) || 0));
    onSetSteps(value);
    setEditableSteps(String(value));
    sounds.playClick();
  };

  const handleIotSubmit = (e) => {
    e.preventDefault();
    if (!iotDeviceName.trim() || !iotSteps.trim()) return;
    const steps = Math.max(0, Math.floor(Number(iotSteps) || 0));
    if (steps === 0) return;
    sounds.playSuccess();
    onLogIotSteps({
      deviceName: iotDeviceName.trim(),
      deviceId: iotDeviceId.trim() || 'iot-device',
      steps,
      timestamp: iotTimestamp || new Date().toISOString()
    });
    setIotModalOpen(false);
    setIotDeviceName('');
    setIotDeviceId('');
    setIotSteps('');
    setIotTimestamp(new Date().toISOString().slice(0, 16));
  };

  const resetForm = () => {
    setWorkoutName('');
    setWorkoutType('Strength & Gym');
    setDuration(45);
    setIntensity('High');
    setSets(12);
    setReps(12);
    setEditingId(null);
  };

  const startEdit = (workout) => {
    sounds.playClick();
    setEditingId(workout.id);
    setWorkoutType(workout.type || 'Strength & Gym');
    setWorkoutName(workout.name || '');
    setDuration(workout.duration || 45);
    setIntensity(workout.intensity || 'Medium');
    setSets(workout.sets || 0);
    setReps(workout.reps || 12);
    setShowWorkoutForm(true);
    requestAnimationFrame(() => nameInputRef.current?.focus());
  };

  const handleWorkoutSubmit = (e) => {
    e.preventDefault();
    if (!workoutName.trim()) return;

    sounds.playSuccess();
    const estCalories = Math.round(duration * (intensity === 'High' ? 9.5 : intensity === 'Medium' ? 7 : 5));
    const payload = {
      type: workoutType,
      name: workoutName.trim(),
      duration: Number(duration),
      intensity,
      sets: Number(sets) || 0,
      ...(Number(reps) > 0 ? { reps: Number(reps) } : {}),
      calories: estCalories,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    if (editingId && onUpdateWorkout) {
      onUpdateWorkout(editingId, payload);
    } else {
      onLogWorkout(payload);
    }
    resetForm();
    setShowWorkoutForm(false);
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm rounded-xl border border-charcoal/15 dark:border-white/15 bg-white dark:bg-white/[0.04] text-charcoal dark:text-ivory transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep';
  const labelClass = 'text-[11px] font-mono tracking-[0.14em] uppercase text-charcoal/55 dark:text-ivory/60 mb-1.5 block';

  const statCards = [
    { label: 'Weekly activity', value: `${weeklyWorkoutHours} hrs`, sub: 'Total workout time' },
    { label: 'Weekly average', value: `${(weeklyStepAvg / 1000).toFixed(1)}k`, sub: 'Steps per day' },
    { label: 'Active streak', value: `${streakEngine?.currentStreak ?? 0} days`, sub: 'Consistency tracker' },
    { label: 'Daily goal', value: `${activeMinutes}/${activeGoal}`, sub: 'Active minutes' },
  ];

  return (
    <section id="fitness" data-reveal className="scroll-mt-24">
      <div className="panel p-6 sm:p-8 shadow-card-soft">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/[0.07] dark:border-white/[0.08]">
          <div>
            <p className="label-mono mb-2">Movement &amp; fitness · Today</p>
            <h2 className="font-display text-3xl tracking-[-0.02em] text-charcoal dark:text-ivory">Movement, measured</h2>
            <p className="mt-1.5 text-sm text-charcoal/60 dark:text-ivory/60">
              Steps, active minutes and workouts — one module inside your Life OS.
            </p>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              if (showWorkoutForm) resetForm();
              setShowWorkoutForm(!showWorkoutForm);
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal text-xs font-bold uppercase tracking-[0.1em] hover:-translate-y-0.5 transition-transform self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{showWorkoutForm ? 'Close form' : 'Log workout'}</span>
          </button>
          <button
            onClick={() => { sounds.playClick(); setIotModalOpen(true); }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-charcoal/[0.15] dark:border-white/[0.10] text-xs font-bold uppercase tracking-[0.1em] text-charcoal dark:text-ivory hover:bg-charcoal/[0.05] dark:hover:bg-white/[0.04] transition-colors self-start sm:self-auto"
            title="Log steps from an IoT device / sensor"
          >
            <Phone className="w-4 h-4" />
            <span>Log IoT steps</span>
          </button>
        </div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 pt-6">
          {/* Steps — refined ring, exact %, clickable detail */}
          <div className="lg:col-span-6 panel-flat p-6 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <span className="label-mono flex items-center gap-2">
                <Footprints className="w-4 h-4 text-sage-deep dark:text-sage-mid" /> Daily steps
              </span>
              <span className="font-mono text-xs font-bold text-sage-deep dark:text-sage-mid">
                {exactPercent.toFixed(1)}% of target
              </span>
            </div>

            <button
              onClick={() => { sounds.playClick(); setDetailOpen(!detailOpen); }}
              aria-expanded={detailOpen}
              aria-controls="step-detail"
              className="group relative mx-auto w-52 h-52 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep"
              title="View weekly step comparison"
            >
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="42" fill="none" strokeWidth="5" className="stroke-charcoal/10 dark:stroke-white/10" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  strokeWidth="5"
                  strokeLinecap="round"
                  className="stroke-sage-deep dark:stroke-sage-mid"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: prefersReducedMotion() ? 'none' : 'stroke-dashoffset 900ms cubic-bezier(0.22,1,0.36,1)' }}
                />
              </svg>
              <span className="relative text-center px-6">
                <span className="metric-display block text-[2.6rem] text-charcoal dark:text-ivory">
                  {fitness.stepsToday.toLocaleString()}
                </span>
                <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/55 dark:text-ivory/60">
                  / {goal.toLocaleString()} steps
                </span>
                <span className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-sage-deep dark:text-sage-mid">
                  {overBy > 0 ? `+${overBy.toLocaleString()} over target` : `${Math.max(0, goal - fitness.stepsToday).toLocaleString()} to go`}
                </span>
                <span className="mt-2 flex items-center justify-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal/45 dark:text-ivory/45 group-hover:text-charcoal/70 dark:group-hover:text-ivory/70 transition-colors">
                  Week view <ChevronDown className={`w-3 h-3 transition-transform ${detailOpen ? 'rotate-180' : ''}`} />
                </span>
              </span>
            </button>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/70 dark:bg-white/[0.04] border border-charcoal/[0.06] dark:border-white/[0.08] px-2 py-2.5">
                <div className="label-mono !text-[10px]">Progress</div>
                <div className="mt-1 text-sm font-bold tabular-nums text-charcoal dark:text-ivory">{exactPercent.toFixed(1)}%</div>
              </div>
              <div className="rounded-xl bg-white/70 dark:bg-white/[0.04] border border-charcoal/[0.06] dark:border-white/[0.08] px-2 py-2.5">
                <div className="label-mono !text-[10px]">Distance</div>
                <div className="mt-1 text-sm font-bold tabular-nums text-charcoal dark:text-ivory">{estimatedKm} km</div>
              </div>
              <div className="rounded-xl bg-white/70 dark:bg-white/[0.04] border border-charcoal/[0.06] dark:border-white/[0.08] px-2 py-2.5">
                <div className="label-mono !text-[10px]">Energy</div>
                <div className="mt-1 text-sm font-bold tabular-nums text-charcoal dark:text-ivory">~{estimatedStepKcal} kcal</div>
              </div>
            </div>

            {detailOpen && (
              <div id="step-detail" className="mt-4 rounded-xl bg-white/70 dark:bg-white/[0.03] border border-charcoal/[0.06] dark:border-white/[0.08] p-4 animate-fade-in">
                <div className="flex items-center justify-between">
                  <span className="label-mono">This week</span>
                  <span className="font-mono text-[11px] text-charcoal/55 dark:text-ivory/60">
                    Best: {weekDays[bestStepIndex]} · {(stepHistory[bestStepIndex] || 0).toLocaleString()}
                  </span>
                </div>
                <div className="mt-3 flex items-end gap-2 h-20" role="img" aria-label={`Steps this week average ${weeklyStepAvg.toLocaleString()} per day`}>
                  {stepHistory.map((val, i) => (
                    <div key={weekDays[i]} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                      <div
                        className={`w-full rounded-t-md origin-bottom ${i === 6 ? 'bg-sage-deep dark:bg-sage-mid' : 'bg-stone dark:bg-white/25'}`}
                        style={{ height: `${Math.max(8, Math.min(100, (val / 15000) * 100))}%` }}
                      />
                      <span className={`font-mono text-[10px] ${i === 6 ? 'text-charcoal dark:text-ivory font-bold' : 'text-charcoal/50 dark:text-ivory/50'}`}>
                        {weekDays[i]?.[0]}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-2 font-mono text-[11px] text-charcoal/55 dark:text-ivory/60">
                  Daily average {weeklyStepAvg.toLocaleString()} steps
                </p>
              </div>
            )}

            <div className="mt-auto pt-5">
              <span className={labelClass}>Quick add steps</span>
              <div className="grid grid-cols-3 gap-2">
                {[500, 1000, 2500].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => handleStepAdd(amount)}
                    className={`min-h-11 px-3 rounded-xl text-sm font-bold tabular-nums transition-colors ${
                      amount === 2500
                        ? 'bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal hover:bg-sage-deep dark:hover:bg-sage-mid dark:hover:text-charcoal'
                        : 'bg-white dark:bg-white/[0.04] border border-charcoal/15 dark:border-white/15 text-charcoal dark:text-ivory hover:border-sage-deep dark:hover:border-sage-mid'
                    }`}
                  >
                    +{amount.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>

            <div className="mt-4">
              <span className={labelClass}>Set step count</span>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={editableSteps}
                  onChange={(e) => setEditableSteps(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 text-sm rounded-xl border border-charcoal/15 dark:border-white/15 bg-white dark:bg-white/[0.04] text-charcoal dark:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep"
                />
                <button
                  onClick={handleSetManualSteps}
                  className="px-4 py-2.5 rounded-xl bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal text-xs font-bold uppercase tracking-[0.1em] transition-colors hover:bg-sage-deep dark:hover:bg-sage-mid dark:hover:text-charcoal"
                >
                  Set steps
                </button>
              </div>
            </div>

          {/* Right: weekly stats + history + chart */}
          <div className="lg:col-span-6 flex flex-col gap-5 min-w-0">
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
              {statCards.map((card) => (
                <div key={card.label} className="panel-flat p-4 transition-transform duration-300 hover:-translate-y-0.5">
                  <div className="label-mono">{card.label}</div>
                  <div className="metric-display mt-2 text-[1.65rem] text-charcoal dark:text-ivory">{card.value}</div>
                  <div className="mt-1 text-[11px] font-mono uppercase tracking-wider text-charcoal/55 dark:text-ivory/55">{card.sub}</div>
                  {card.label === 'Daily goal' && (
                    <div className="mt-2.5 h-1.5 rounded-full bg-charcoal/[0.08] dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-sage-deep dark:bg-sage-mid"
                        style={{ width: `${activePercent}%`, transition: prefersReducedMotion() ? 'none' : 'width 700ms cubic-bezier(0.22,1,0.36,1)' }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {showWorkoutForm && (
              <form onSubmit={handleWorkoutSubmit} className="panel-flat p-5 space-y-4 animate-fade-in">
                <div className="flex items-center justify-between">
                  <span className="label-mono">{editingId ? 'Edit workout' : 'Log new session'}</span>
                  <span className="font-mono text-[11px] text-charcoal/50 dark:text-ivory/50">Enter saves</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass} htmlFor="work-type">Workout type</label>
                    <select id="work-type" value={workoutType} onChange={(e) => setWorkoutType(e.target.value)} className={inputClass}>
                      {workoutTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="work-name">Workout title</label>
                    <input
                      ref={nameInputRef}
                      type="text"
                      required
                      placeholder="e.g. Upper body — press and rows"
                      id="work-name"
                      value={workoutName}
                      onChange={(e) => setWorkoutName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className={labelClass} htmlFor="work-duration">Duration · min</label>
                    <input type="number" min="5" max="240" id="work-duration" value={duration} onChange={(e) => setDuration(e.target.value)} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="work-intensity">Intensity</label>
                    <select id="work-intensity" value={intensity} onChange={(e) => setIntensity(e.target.value)} className={inputClass}>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="work-sets">Sets</label>
                    <input type="number" min="0" max="60" id="work-sets" value={sets} onChange={(e) => setSets(e.target.value)} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="work-reps">Reps / set</label>
                    <input type="number" min="0" max="100" id="work-reps" value={reps} onChange={(e) => setReps(e.target.value)} className={inputClass} />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => { resetForm(); setShowWorkoutForm(false); }}
                    className="min-h-11 px-4 rounded-full text-xs font-bold uppercase tracking-[0.08em] text-charcoal/70 dark:text-ivory/70 hover:bg-charcoal/[0.05] dark:hover:bg-white/[0.06]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-11 px-5 rounded-full bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal text-xs font-bold uppercase tracking-[0.08em] hover:-translate-y-0.5 transition-transform"
                  >
                    {editingId ? 'Save changes' : 'Save workout'}
                  </button>
                </div>
              </form>
            )}

            <div className="panel-flat p-5">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-charcoal/60 dark:text-ivory/60">
                  Workout history · {fitness.workouts.length}
                </h3>
                <span className="font-mono text-[11px] text-charcoal/55 dark:text-ivory/55 tabular-nums">
                  {totalDuration} active minutes
                </span>
              </div>

              <div className="space-y-2.5">
                {fitness.workouts.length === 0 ? (
                  <div className="p-8 text-center text-sm text-charcoal/60 dark:text-ivory/60">
                    No workouts logged yet today. Log your first session to start the week.
                  </div>
                ) : (
                  fitness.workouts.map((w) => (
                    <div
                      key={w.id}
                      className="group p-4 rounded-2xl border border-charcoal/[0.07] dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] flex items-start sm:items-center justify-between gap-3 transition-colors hover:border-sage/50"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <span className="p-2.5 rounded-xl bg-sage-soft dark:bg-sage/15 text-sage-deep dark:text-sage-mid shrink-0">
                          <Activity className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-sm font-bold text-charcoal dark:text-ivory truncate">{w.name}</h4>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-stone-soft dark:bg-white/[0.06] text-charcoal/70 dark:text-ivory/70">
                              {w.type}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-sage-deep dark:text-sage-mid">
                              <Check className="w-3 h-3" /> Done
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5 flex-wrap text-xs text-charcoal/60 dark:text-ivory/60 mt-1.5 font-mono tabular-nums">
                            <span className="inline-flex items-center gap-1"><Timer className="w-3.5 h-3.5" />{w.duration} min</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-sage-deep dark:text-sage-mid font-semibold">
                              <Flame className="w-3.5 h-3.5" />{w.calories} kcal
                            </span>
                            {w.sets > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{w.sets} sets{w.reps ? ` × ${w.reps} reps` : ''}</span>
                              </>
                            )}
                            {w.intensity && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{w.intensity} effort</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <span className="hidden md:inline font-mono text-[11px] text-charcoal/50 dark:text-ivory/50 mr-1">{w.time}</span>
                        <button
                          onClick={() => startEdit(w)}
                          className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-full text-charcoal/60 dark:text-ivory/60 hover:bg-sage/15 hover:text-sage-deep dark:hover:text-sage-mid"
                          title={`Edit ${w.name}`}
                          aria-label={`Edit ${w.name}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => { sounds.playClick(); onDeleteWorkout(w.id); }}
                          className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-full text-charcoal/60 dark:text-ivory/60 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/30 dark:hover:text-red-300"
                          title={`Delete ${w.name}`}
                          aria-label={`Delete ${w.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-sage-soft/60 dark:bg-sage/[0.08] border border-sage/25 px-4 py-3 text-xs text-sage-deep dark:text-sage-mid">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <Zap className="w-4 h-4" /> Daily target · {activeGoal} active minutes / {goal.toLocaleString()} steps
                </span>
                <span className="font-mono font-bold tabular-nums shrink-0">
                  {activeMinutes >= activeGoal ? 'Goal reached' : 'In progress'}
                </span>
              </div>
            </div>

            {/* Weekly activity chart */}
            <div className="panel-flat p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-charcoal/60 dark:text-ivory/60">Weekly activity</h3>
                <span className="font-mono text-[11px] tabular-nums text-charcoal/55 dark:text-ivory/55" aria-live="polite">
                  {weekDays[selectedDay]} · {(workoutMins[selectedDay] ?? 0)} min · {(stepHistory[selectedDay] ?? 0).toLocaleString()} steps
                </span>
              </div>
              <div className="mt-4 flex items-end gap-2 sm:gap-3 h-28">
                {weekDays.map((day, idx) => {
                  const val = workoutMins[idx] ?? 0;
                  const selected = selectedDay === idx;
                  return (
                    <button
                      key={day}
                      onClick={() => { sounds.playClick(); setSelectedDay(idx); }}
                      onFocus={() => setSelectedDay(idx)}
                      aria-label={`${day}: ${val} active minutes, ${(stepHistory[idx] ?? 0).toLocaleString()} steps`}
                      aria-pressed={selected}
                      className="group flex-1 min-w-0 h-full flex flex-col items-center justify-end gap-2 rounded-t-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep"
                    >
                      <span className="font-mono text-[10px] tabular-nums text-charcoal/50 dark:text-ivory/50 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                        {val}m
                      </span>
                      <span
                        className={`w-full max-w-10 rounded-t-lg origin-bottom animate-grow-y transition-colors ${
                          selected ? 'bg-sage-deep dark:bg-sage-mid' : 'bg-stone dark:bg-white/25 group-hover:bg-sage-mid dark:group-hover:bg-sage'
                        }`}
                        style={{ height: `${Math.max(6, (val / maxWorkoutMins) * 100)}%`, animationDelay: `${idx * 60}ms` }}
                      />
                      <span className={`font-mono text-[11px] ${selected ? 'font-bold text-charcoal dark:text-ivory' : 'text-charcoal/55 dark:text-ivory/55'}`}>
                        {day[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex items-center gap-2 font-mono text-[11px] text-charcoal/55 dark:text-ivory/55">
                <TrendingUp className="w-3.5 h-3.5 text-sage-deep dark:text-sage-mid" />
                <span>{weeklyWorkoutHours} hrs trained this week · {weeklyStepAvg.toLocaleString()} avg steps/day</span>
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* IoT steps log modal */}
        {iotModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" role="dialog" aria-modal="true">
            <div className="panel-flat p-6 w-full max-w-md mx-4">
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="label-mono flex items-center gap-2">
                  <Phone className="w-4 h-4 text-sage-deep dark:text-sage-mid" /> Log IoT steps
                </span>
                <button
                  onClick={() => setIotModalOpen(false)}
                  className="text-charcoal/50 dark:text-ivory/50 hover:text-charcoal dark:hover:text-ivory"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>
              <form onSubmit={handleIotSubmit} className="space-y-3">
                <div>
                  <label className={labelClass} htmlFor="iot-device-name">Device name</label>
                  <input
                    id="iot-device-name"
                    type="text"
                    required
                    placeholder="e.g. Garmin Forerunner"
                    value={iotDeviceName}
                    onChange={(e) => setIotDeviceName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="iot-device-id">Device ID</label>
                  <input
                    id="iot-device-id"
                    type="text"
                    placeholder="iot-device-01"
                    value={iotDeviceId}
                    onChange={(e) => setIotDeviceId(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="iot-steps">Steps</label>
                  <input
                    id="iot-steps"
                    type="number"
                    min="0"
                    required
                    placeholder="e.g. 4200"
                    value={iotSteps}
                    onChange={(e) => setIotSteps(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="iot-timestamp">Timestamp</label>
                  <input
                    id="iot-timestamp"
                    type="datetime-local"
                    required
                    value={iotTimestamp}
                    onChange={(e) => setIotTimestamp(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIotModalOpen(false)}
                    className="min-h-11 px-4 rounded-full text-xs font-bold uppercase tracking-[0.08em] text-charcoal/70 dark:text-ivory/70 hover:bg-charcoal/[0.05] dark:hover:bg-white/[0.06]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-11 px-5 rounded-full bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal text-xs font-bold uppercase tracking-[0.08em] hover:-translate-y-0.5 transition-transform"
                  >
                    Log steps
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
    </section>
  );
  };