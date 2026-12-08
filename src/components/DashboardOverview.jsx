import React from 'react';
import {
  Flame,
  Shield,
  CheckCircle2,
  Clock,
  Footprints,
  Utensils,
  Zap,
  Award,
  ArrowUpRight,
  Activity,
  CalendarDays
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

const ProgressRing = ({ value, size = 76, stroke = 6, className = '', trackClass = '', ringClass = '' }) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, value)) / 100) * circumference;
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} className={trackClass} stroke="currentColor" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          className={ringClass}
          stroke="currentColor"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 700ms cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
    </div>
  );
};

const MetricTile = ({ eyebrow, icon: Icon, tone, value, sub, percent, foot, footValue, actionLabel, onAction }) => (
  <div className="group relative rounded-2xl border border-black/5 dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1F221D] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 dark:hover:border-amber-400/40 hover:shadow-card dark:hover:shadow-card-dark">
    <div className="flex items-center justify-between mb-6">
      <span className="label-mono">{eyebrow}</span>
      <span className={`p-2 rounded-lg ${tone.iconBg}`}>
        <Icon className={`w-4 h-4 ${tone.icon}`} />
      </span>
    </div>

    <div className="flex items-baseline gap-2">
      <span className="font-display text-3xl sm:text-[2.1rem] leading-none tracking-wide text-charcoal dark:text-ivory">{value}</span>
      {sub && <span className="text-xs font-mono uppercase tracking-wider text-charcoal/60 dark:text-ivory/60">{sub}</span>}
    </div>

    <div className="mt-4 h-1.5 w-full rounded-full bg-slate-900/[0.07] dark:bg-white/10 overflow-hidden">
      <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${Math.min(100, Math.max(0, percent))}%`, transition: 'width 700ms cubic-bezier(0.22,1,0.36,1)' }} />
    </div>

    <div className="mt-3 flex items-center justify-between text-[11px] font-mono">
      <span className="text-charcoal/60 dark:text-ivory/60 truncate pr-2">{foot}</span>
      <span className={`${tone.text} font-bold shrink-0`}>{footValue}</span>
    </div>

    {actionLabel && (
      <button
        onClick={onAction}
        className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-charcoal/60 dark:text-ivory/60 hover:text-sage-deep dark:hover:text-sage-mid transition-colors"
      >
        {actionLabel}
        <ArrowUpRight className="w-3 h-3" />
      </button>
    )}
  </div>
);

export const DashboardOverview = ({
  streakEngine,
  onToggleGraceShield,
  overallProgress,
  study,
  habits,
  fitness,
  nutrition,
  profile,
  onOpenProfile
}) => {
  const completedHabitsCount = habits.filter((h) => h.completed).length;
  const totalHabitsCount = habits.length;
  const habitCompletionRate = totalHabitsCount > 0 ? Math.round((completedHabitsCount / totalHabitsCount) * 100) : 0;

  const stepProgress = Math.min(100, Math.round((fitness.stepsToday / fitness.stepGoal) * 100));
  const studyProgress = Math.min(100, Math.round((study.focusBlocksToday / study.dailyBlockTarget) * 100));
  const totalProtein = nutrition.meals.reduce((acc, m) => acc + (m.protein || 0), 0);
  const proteinProgress = Math.min(100, Math.round((totalProtein / nutrition.proteinGoal) * 100));
  const calorieConsumed = nutrition.meals.reduce((acc, m) => acc + (m.calories || 0), 0);
  const calorieProgress = Math.min(100, Math.round((calorieConsumed / nutrition.calorieGoal) * 100));
  const workoutMinutes = fitness.workouts.reduce((acc, w) => acc + (w.duration || 0), 0);
  const distanceKm = ((fitness.stepsToday * 0.75) / 1000).toFixed(1);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <section id="dashboard" className="w-full pt-10 pb-4 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* Identity + overall score */}
        <div className="relative overflow-hidden rounded-3xl border border-black/5 dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1F221D]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
          <div className="relative p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-6">
              <button onClick={onOpenProfile} className="relative group shrink-0" aria-label="Open profile">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-amber-400/60 group-hover:border-amber-400 transition-colors"
                />
                <span className="absolute -bottom-1.5 -right-1.5 p-1 rounded-md bg-sage text-charcoal">
                  <Award className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
              </button>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h2 id="dashboard-title" tabIndex={-1} className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-charcoal dark:text-ivory leading-none outline-none focus-visible:ring-2 focus-visible:ring-sage-deep">{profile.name}</h2>
                  <span className="px-2 py-0.5 rounded-md bg-sage/15 text-sage-deep dark:text-sage-mid border border-amber-400/30 text-[11px] font-mono font-bold uppercase tracking-[0.12em]">
                    {profile.year?.split('—')[0]?.trim() || 'Student'}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-900/5 dark:bg-white/5 text-charcoal/60 dark:text-ivory/75 border border-black/5 dark:border-white/10 text-[11px] font-mono font-bold uppercase tracking-[0.12em]">
                    GPA {profile.stats?.gpa}
                  </span>
                </div>
                <p className="text-sm text-charcoal/60 dark:text-ivory/75 truncate">
                  {profile.major} <span className="text-charcoal/60 dark:text-ivory/75">· {profile.university}</span>
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {(profile.tags || []).map((tag) => (
                    <span key={tag} className="text-[11px] font-mono text-charcoal/60 dark:text-ivory/60 border border-black/10 dark:border-white/10 rounded px-1.5 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-5 rounded-2xl border border-black/5 dark:border-white/10 bg-stone-soft/60 dark:bg-charcoal px-5 py-4 self-stretch lg:self-auto justify-between sm:justify-start">
              <div>
                <div className="label-mono mb-1">Daily completion</div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl sm:text-5xl text-charcoal dark:text-ivory leading-none">{overallProgress}%</span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-sage-deep dark:text-sage-mid font-bold">
                    {overallProgress >= 80 ? 'On target' : 'Building'}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-charcoal/60 dark:text-ivory/60 mt-1.5">
                  {completedHabitsCount}/{totalHabitsCount} tasks · {study.focusBlocksToday} blocks
                </div>
              </div>
              <ProgressRing
                value={overallProgress}
                size={68}
                stroke={5}
                className="text-charcoal/10 dark:text-ivory/10"
                trackClass="text-charcoal/10 dark:text-ivory/10"
                ringClass="text-sage-mid"
              />
            </div>
          </div>
        </div>

        {/* Streak engine + grace days */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-3xl border border-black/5 dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1F221D] p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b border-black/5 dark:border-white/10">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-sage flex items-center justify-center shrink-0">
                  <Flame className="w-6 h-6 text-charcoal fill-slate-950" />
                </div>
                <div>
                  <h3 className="font-display text-xl uppercase tracking-wide text-charcoal dark:text-ivory leading-none">Streak engine</h3>
                  <p className="text-xs text-charcoal/60 dark:text-ivory/60 mt-1.5">Study, movement and nutrition held together by one daily chain.</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div>
                  <div className="label-mono mb-1">Current</div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl text-sage-deep dark:text-sage-mid leading-none">{streakEngine.currentStreak}</span>
                    <span className="text-[11px] font-mono uppercase text-charcoal/60 dark:text-ivory/60">days</span>
                  </div>
                </div>
                <div className="w-px h-9 bg-black/10 dark:bg-white/10" />
                <div>
                  <div className="label-mono mb-1">Best</div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-3xl text-charcoal dark:text-ivory leading-none">{streakEngine.bestStreak}</span>
                    <span className="text-[11px] font-mono uppercase text-charcoal/60 dark:text-ivory/60">days</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="label-mono">Last 7 days</span>
                <span className="flex items-center gap-1.5 text-[11px] font-mono text-charcoal/60 dark:text-ivory/60">
                  <CalendarDays className="w-3.5 h-3.5 text-sage-deep" />
                  1 grace day used
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {days.map((day, idx) => {
                  const isToday = idx === 6;
                  const isGraceDay = idx === 4;
                  const isCompleted = Boolean(streakEngine.streakHistory?.[idx]) || isToday;
                  return (
                    <div
                      key={day}
                      className={`rounded-xl border p-2.5 sm:p-3 text-center transition-colors ${
                        isGraceDay
                          ? 'bg-sage/10 border-amber-400/40'
                          : isCompleted
                          ? 'bg-sage-deep/10 border-sage-deep/30'
                          : 'bg-slate-900/[0.03] dark:bg-white/[0.03] border-black/5 dark:border-white/10'
                      }`}
                    >
                      <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-charcoal/60 dark:text-ivory/60 mb-2">{day}</div>
                      <div className="flex items-center justify-center h-6">
                        {isGraceDay ? (
                          <Shield className="w-5 h-5 text-sage-deep" />
                        ) : isCompleted ? (
                          <Flame className="w-5 h-5 text-sage-deep fill-sage-deep/80" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border-2 border-dashed border-charcoal/20 dark:border-white/25" />
                        )}
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-charcoal/60 dark:text-ivory/75 mt-2">
                        {isGraceDay ? 'Grace' : isCompleted ? 'Held' : 'Open'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl border border-amber-400/30 dark:border-amber-400/20 bg-sage-soft/60 dark:bg-sage/10 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-lg bg-sage/20 text-sage-deep dark:text-sage-mid">
                    <Shield className="w-5 h-5" />
                  </span>
                  <h4 className="font-display text-lg uppercase tracking-wide text-charcoal dark:text-ivory leading-none">Grace days</h4>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-sage text-charcoal text-[11px] font-mono font-bold">
                  {streakEngine.graceDaysAvailable} LEFT
                </span>
              </div>

              <p className="text-xs leading-relaxed text-charcoal/60 dark:text-ivory/75 mb-5">
                Midterms, project crunches, sick days. Grace days freeze the chain instead of resetting it.
              </p>

              <div className="space-y-2.5 rounded-xl border border-amber-400/25 dark:border-amber-400/15 bg-white/70 dark:bg-black/20 p-3.5 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-charcoal/60 dark:text-ivory/60">Available</span>
                  <span className="font-bold text-sage-deep dark:text-sage-mid">{streakEngine.graceDaysAvailable} shields</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-charcoal/60 dark:text-ivory/60">Today</span>
                  <span className={`font-bold ${streakEngine.shieldActive ? 'text-sage-deep dark:text-sage-mid' : 'text-charcoal/60 dark:text-ivory/60'}`}>
                    {streakEngine.shieldActive ? 'ACTIVE' : 'DORMANT'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-charcoal/60 dark:text-ivory/60">Used this month</span>
                  <span className="text-charcoal/75 dark:text-ivory/75">{streakEngine.graceDaysUsed}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-charcoal/60 dark:text-ivory/60">Refill</span>
                  <span className="text-charcoal/75 dark:text-ivory/75">1st (+2)</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                sounds.playAlert();
                onToggleGraceShield();
              }}
              className={`mt-6 w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-[0.12em] transition-all flex items-center justify-center gap-2 ${
                streakEngine.shieldActive
                  ? 'bg-sage hover:bg-sage-mid text-charcoal'
                  : 'bg-charcoal dark:bg-ivory text-white dark:text-charcoal hover:bg-slate-800 dark:hover:bg-slate-200'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>{streakEngine.shieldActive ? 'Shield engaged' : 'Protect today'}</span>
            </button>
          </div>
        </div>

        {/* Metric tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <MetricTile
            eyebrow="Study blocks"
            icon={Clock}
            tone={{ iconBg: 'bg-sage/15', icon: 'text-sage-deep dark:text-sage-mid', bar: 'bg-sage', text: 'text-sage-deep dark:text-sage-mid' }}
            value={`${study.focusBlocksToday}/${study.dailyBlockTarget}`}
            sub={`${study.totalMinutesToday} min`}
            percent={studyProgress}
            foot="Daily focus quota"
            footValue={`${studyProgress}%`}
            actionLabel="Open pomodoro"
            onAction={() => document.getElementById('pomodoro')?.scrollIntoView({ behavior: 'smooth' })}
          />

          <MetricTile
            eyebrow="Habits"
            icon={CheckCircle2}
            tone={{ iconBg: 'bg-sage-deep/15', icon: 'text-sage-deep dark:text-sage-mid', bar: 'bg-sage-deep', text: 'text-sage-deep dark:text-sage-mid' }}
            value={`${completedHabitsCount}/${totalHabitsCount}`}
            sub="done"
            percent={habitCompletionRate}
            foot="Academic checklist"
            footValue={`${habitCompletionRate}%`}
            actionLabel="Open habits"
            onAction={() => document.getElementById('habits')?.scrollIntoView({ behavior: 'smooth' })}
          />

          <MetricTile
            eyebrow="Steps"
            icon={Footprints}
            tone={{ iconBg: 'bg-sage-mid/15', icon: 'text-sage-deep dark:text-sage-mid', bar: 'bg-sage-mid', text: 'text-sage-deep dark:text-sage-mid' }}
            value={fitness.stepsToday.toLocaleString()}
            sub={`/ ${fitness.stepGoal.toLocaleString()}`}
            percent={stepProgress}
            foot={`${distanceKm} km walked`}
            footValue={`${stepProgress}%`}
            actionLabel="Open fitness"
            onAction={() => document.getElementById('fitness')?.scrollIntoView({ behavior: 'smooth' })}
          />

          <MetricTile
            eyebrow="Nutrition"
            icon={Utensils}
            tone={{ iconBg: 'bg-charcoal/15', icon: 'text-charcoal/80 dark:text-ivory/80', bar: 'bg-charcoal', text: 'text-charcoal/80 dark:text-ivory/80' }}
            value={calorieConsumed}
            sub={`/ ${nutrition.calorieGoal} kcal`}
            percent={calorieProgress}
            foot={`${totalProtein}g protein · ${proteinProgress}%`}
            footValue={`${calorieProgress}%`}
            actionLabel="Open nutrition"
            onAction={() => document.getElementById('nutrition')?.scrollIntoView({ behavior: 'smooth' })}
          />
        </div>

        {/* Secondary strip: workout + today's shape */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <div className="rounded-2xl border border-black/5 dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1F221D] p-5 flex items-center gap-4">
            <span className="p-2.5 rounded-lg bg-sage/15 text-sage-deep dark:text-sage-mid">
              <Activity className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="label-mono">Movement</div>
              <div className="font-display text-xl text-charcoal dark:text-ivory leading-none mt-1.5">
                {workoutMinutes} <span className="text-xs font-mono uppercase text-charcoal/50">min logged</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-black/5 dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1F221D] p-5 flex items-center gap-4">
            <span className="p-2.5 rounded-lg bg-sage-deep/15 text-sage-deep dark:text-sage-mid">
              <Zap className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="label-mono">Focus minutes</div>
              <div className="font-display text-xl text-charcoal dark:text-ivory leading-none mt-1.5">
                {study.totalMinutesToday} <span className="text-xs font-mono uppercase text-charcoal/50">min today</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-black/5 dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1F221D] p-5 flex items-center gap-4">
            <span className="p-2.5 rounded-lg bg-charcoal/15 text-charcoal/80 dark:text-ivory/80">
              <Utensils className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="label-mono">Meals logged</div>
              <div className="font-display text-xl text-charcoal dark:text-ivory leading-none mt-1.5">
                {nutrition.meals.length} <span className="text-xs font-mono uppercase text-charcoal/50">today</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
