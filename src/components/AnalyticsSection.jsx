import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Brain, 
  Footprints, 
  Utensils, 
  Award,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const AnalyticsSection = ({ analytics, streakEngine }) => {
  const [activeMetric, setActiveMetric] = useState('study'); // 'study' | 'fitness' | 'nutrition'
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const metricsConfig = {
    study: {
      label: 'Study Focus Hours',
      unit: 'hrs',
      color: 'bg-charcoal dark:bg-ivory',
      activeColor: 'bg-sage-deep dark:bg-sage-mid',
      textColor: 'text-charcoal dark:text-ivory',
      data: analytics.studyHours,
      max: 10,
      target: 6.0,
      description: 'Daily recorded Pomodoro focus blocks and academic revision time.'
    },
    fitness: {
      label: 'Campus Steps',
      unit: 'steps',
      color: 'bg-sage-deep',
      activeColor: 'bg-sage',
      textColor: 'text-sage-deep dark:text-sage-mid',
      data: analytics.stepHistory,
      max: 15000,
      target: 10000,
      description: 'Campus walking, cardio, and active daily steps recorded.'
    },
    nutrition: {
      label: 'Nutrition Adherence',
      unit: '%',
      color: 'bg-sage',
      activeColor: 'bg-sage-mid',
      textColor: 'text-sage-deep dark:text-sage-mid',
      data: analytics.nutritionAdherence,
      max: 120,
      target: 100,
      description: 'Macronutrient and daily calorie target adherence.'
    }
  };

  const curr = metricsConfig[activeMetric];

  // Calculations
  const averageValue = (
    curr.data.reduce((a, b) => a + b, 0) / curr.data.length
  ).toFixed(activeMetric === 'study' ? 1 : 0);

  const bestDayIndex = curr.data.indexOf(Math.max(...curr.data));
  const bestDayName = analytics.weekDays[bestDayIndex];

  return (
    <div id="analytics" className="panel p-6 sm:p-8 shadow-card-soft">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-charcoal/[0.07] dark:border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-sage-soft text-sage-deep dark:bg-sage/15 dark:text-sage-mid">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-2xl tracking-[-0.02em] text-charcoal dark:text-ivory">
              Weekly performance analytics
            </h2>
            <p className="text-xs text-charcoal/55 dark:text-ivory/55">
              Interactive 7-day correlation of study focus, physical movement, and nutritional discipline.
            </p>
          </div>
        </div>

        {/* Metric Switch Tabs */}
        <div className="flex p-1 rounded-full bg-stone-soft dark:bg-white/[0.06] self-start sm:self-auto">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveMetric('study');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeMetric === 'study'
                ? 'bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal shadow-sm'
                : 'text-charcoal/60 dark:text-ivory/60 hover:text-charcoal dark:hover:text-ivory'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Study Hours</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveMetric('fitness');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeMetric === 'fitness'
                ? 'bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal shadow-sm'
                : 'text-charcoal/60 dark:text-ivory/60 hover:text-charcoal dark:hover:text-ivory'
            }`}
          >
            <Footprints className="w-3.5 h-3.5" />
            <span>Steps</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveMetric('nutrition');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeMetric === 'nutrition'
                ? 'bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal shadow-sm'
                : 'text-charcoal/60 dark:text-ivory/60 hover:text-charcoal dark:hover:text-ivory'
            }`}
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>Nutrition %</span>
          </button>
        </div>
      </div>

      {/* Analytics Summary Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
        <div className="panel-flat p-4">
          <div className="label-mono">Weekly Daily Average</div>
          <div className="metric-display mt-1 text-3xl text-charcoal dark:text-ivory">
            {averageValue} <span className="text-xs font-normal text-charcoal/50 dark:text-ivory/50">{curr.unit}</span>
          </div>
          <div className="text-[11px] text-sage-deep dark:text-sage-mid mt-1 flex items-center gap-1 font-semibold">
            <TrendingUp className="w-3 h-3" />
            <span>+14.2% vs previous exam week</span>
          </div>
        </div>

        <div className="panel-flat p-4">
          <div className="label-mono">Peak Performance Day</div>
          <div className="metric-display mt-1 text-3xl text-charcoal dark:text-ivory">
            {bestDayName} <span className="text-xs font-normal text-charcoal/50 dark:text-ivory/50">({Math.max(...curr.data)} {curr.unit})</span>
          </div>
          <div className="text-[11px] text-sage-deep dark:text-sage-mid mt-1 font-semibold">
            Highest sustained focus block
          </div>
        </div>

        <div className="panel-flat p-4">
          <div className="label-mono">Consistency Health</div>
          <div className="metric-display mt-1 text-3xl text-sage-deep dark:text-sage-mid">
            94% Score
          </div>
          <div className="text-[11px] text-charcoal/55 dark:text-ivory/55 mt-1">
            {streakEngine.currentStreak}d Streak • 1 Grace Day Active
          </div>
        </div>
      </div>

      {/* Interactive Bar Chart Visualization */}
      <div className="pt-4">
        <div className="flex items-center justify-between text-xs text-charcoal/55 dark:text-ivory/55 mb-2">
          <span className="font-semibold text-charcoal/80 dark:text-ivory/80">
            {curr.label} Over 7 Days
          </span>
          <span className="font-mono text-[11px]">Target Baseline: {curr.target} {curr.unit}</span>
        </div>

        {/* Chart Canvas Area */}
        <div className="h-64 sm:h-72 w-full pt-8 pb-4 flex items-end justify-between gap-2 sm:gap-4 relative border-b border-charcoal/10 dark:border-white/10">
          {/* Target Reference Line */}
          <div 
            className="absolute left-0 right-0 border-b border-dashed border-charcoal/30 dark:border-white/25 z-0 pointer-events-none"
            style={{ bottom: `${(curr.target / curr.max) * 85}%` }}
          >
            <span className="absolute right-0 -top-4 text-[11px] font-mono text-charcoal/55 dark:text-ivory/55 bg-[#FAF9F5] dark:bg-[#1F221D] px-1">
              Target ({curr.target} {curr.unit})
            </span>
          </div>

          {/* Day Bars */}
          {analytics.weekDays.map((day, idx) => {
            const val = curr.data[idx];
            const heightPercent = Math.min(100, Math.max(12, (val / curr.max) * 100));
            const isHovered = hoveredIndex === idx;
            const isToday = idx === 6;

            return (
              <button
                type="button"
                key={day}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex(null)}
                aria-label={`${day}: ${val} ${curr.unit}`}
                aria-pressed={isHovered}
                className="flex-1 flex flex-col items-center h-full justify-end group relative z-10 cursor-pointer rounded-t-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:ring-offset-2 focus-visible:ring-offset-ivory dark:focus-visible:ring-offset-charcoal"
              >
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute -top-10 bg-charcoal text-ivory text-[11px] font-mono px-2.5 py-1 rounded-lg shadow-lg pointer-events-none whitespace-nowrap z-20 animate-fade-in border border-white/10">
                    <span className="font-bold">{day}: </span>
                    <span>{val} {curr.unit}</span>
                  </div>
                )}

                {/* Animated Pillar */}
                <div 
                  className={`w-full max-w-[42px] rounded-t-xl transition-all duration-300 ${
                    isHovered 
                      ? `${curr.activeColor} shadow-lg scale-105` 
                      : isToday 
                      ? `${curr.color} shadow-md` 
                      : 'bg-stone dark:bg-white/25 hover:bg-sage-mid dark:hover:bg-sage'
                  }`}
                  style={{ height: `${heightPercent}%` }}
                />

                {/* Bottom Day Label */}
                <div className="mt-2 text-center">
                  <span className={`text-xs font-semibold block transition-colors ${
                    isToday 
                      ? 'text-charcoal dark:text-ivory font-bold' 
                      : 'text-charcoal/55 dark:text-ivory/55'
                  }`}>
                    {day}
                  </span>
                  <span className="text-[11px] font-mono text-charcoal/50 dark:text-ivory/50 block -mt-0.5">
                    {val}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
