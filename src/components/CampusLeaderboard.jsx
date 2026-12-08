import React, { useState } from 'react';
import { Trophy, Crown, Flame, Footprints, Brain, Utensils } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const CampusLeaderboard = ({ leaderboard, filter, setFilter }) => {
  const [boardType, setBoardType] = useState('workout');

  const firstPlace = leaderboard.find((u) => u.rank === 1);
  const secondPlace = leaderboard.find((u) => u.rank === 2);
  const thirdPlace = leaderboard.find((u) => u.rank === 3);

  const tabs = [
    { id: 'workout', label: 'Workout / Steps', icon: Footprints },
    { id: 'study', label: 'Study hours', icon: Brain },
    { id: 'nutrition', label: 'Nutrition', icon: Utensils },
  ];

  const metricFor = (user) =>
    boardType === 'workout' ? user.stepsFormatted : `${user.studyHours}h`;
  const metricUnit = boardType === 'workout' ? 'steps' : 'focus logged';

  const filterPills = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'all', label: 'All-Time' },
  ];

  const Podium = ({ user, rank, heightClass, pedestalClass, ringClass }) =>
    user ? (
      <div className="flex-1 flex flex-col items-center min-w-0">
        <div className="relative mb-2">
          <img
            src={user.avatar}
            alt={user.name}
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover ring-4 ${ringClass}`}
          />
        </div>
        <span className="text-xs font-bold text-ivory text-center truncate max-w-[110px]">{user.name}</span>
        <span className="font-mono text-[11px] text-ivory/60 mb-2 tabular-nums">
          {boardType === 'workout' ? user.stepsFormatted : `${user.studyHours}h focus`}
        </span>
        <div className={`w-full ${heightClass} rounded-t-2xl flex flex-col items-center justify-center ${pedestalClass}`}>
          <span className="font-display text-3xl leading-none">{rank}</span>
        </div>
      </div>
    ) : null;

  return (
    <section id="leaderboard" data-reveal className="panel p-6 sm:p-8 shadow-card-soft scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/[0.07] dark:border-white/[0.08]">
        <div>
          <p className="label-mono mb-2">Campus league · Season 4</p>
          <h2 className="font-display text-2xl tracking-[-0.02em] text-charcoal dark:text-ivory">
            Student hall of fame
          </h2>
          <p className="mt-1.5 text-sm text-charcoal/60 dark:text-ivory/60">
            Peer motivation from study rooms, streaks and steps.
          </p>
        </div>

        <div className="flex p-1 rounded-full bg-stone-soft dark:bg-white/[0.06] self-start sm:self-auto" role="tablist" aria-label="Leaderboard metric">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={boardType === id}
              onClick={() => { sounds.playClick(); setBoardType(id); }}
              className={`min-h-11 px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.06em] transition-colors flex items-center gap-1.5 ${
                boardType === id
                  ? 'bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal shadow-sm'
                  : 'text-charcoal/60 dark:text-ivory/60 hover:text-charcoal dark:hover:text-ivory'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{label.split(' /')[0].split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Time-filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterPills.map((pill) => (
          <button
            key={pill.id}
            onClick={() => { sounds.playClick(); setFilter(pill.id); }}
            className={`min-h-10 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
              filter === pill.id
                ? 'bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal shadow-sm'
                : 'bg-stone-soft/60 dark:bg-white/[0.03] border border-charcoal/[0.07] dark:border-white/[0.08] text-charcoal dark:text-ivory hover:bg-charcoal/[0.05] dark:hover:bg-white/[0.04]'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      <div className="py-8 my-5 rounded-3xl bg-charcoal border border-charcoal text-ivory relative overflow-hidden">
        <div className="relative z-10 max-w-lg mx-auto flex items-end justify-center gap-3 sm:gap-6 pt-8 px-4">
          <Podium
            user={secondPlace}
            rank={2}
            heightClass="h-24 sm:h-28"
            pedestalClass="bg-stone text-charcoal"
            ringClass="ring-stone/70"
          />
          {firstPlace && (
            <div className="flex-1 flex flex-col items-center -mt-6 min-w-0">
              <Crown className="w-6 h-6 text-sage-mid mb-1.5" aria-hidden="true" />
              <div className="relative mb-2">
                <img
                  src={firstPlace.avatar}
                  alt={firstPlace.name}
                  width={80}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-4 ring-sage-mid"
                />
              </div>
              <span className="text-sm font-extrabold text-ivory text-center truncate max-w-[130px]">{firstPlace.name}</span>
              <span className="font-mono text-[11px] font-semibold text-sage-mid mb-2 tabular-nums">
                {boardType === 'workout' ? `${firstPlace.stepsFormatted} steps` : `${firstPlace.studyHours}h study`}
              </span>
              <div className="w-full h-32 sm:h-36 rounded-t-2xl bg-gradient-to-t from-sage-deep to-sage-mid text-charcoal flex flex-col items-center justify-center">
                <span className="font-display text-4xl leading-none">1</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] font-bold mt-1">Top scholar</span>
              </div>
            </div>
          )}
          <Podium
            user={thirdPlace}
            rank={3}
            heightClass="h-20 sm:h-24"
            pedestalClass="bg-stone-soft text-charcoal"
            ringClass="ring-stone/50"
          />
        </div>
      </div>

      <div className="pt-2">
        <div className="flex items-center justify-between pb-3">
          <span className="label-mono">Campus ranking</span>
          <span className="font-mono text-[11px] text-charcoal/50 dark:text-ivory/50">Top 5 students · {filterPills.find((f) => f.id === filter)?.label}</span>
        </div>

        <ol className="space-y-2.5">
          {leaderboard.map((user) => {
            const isSelf = user.isUser;
            return (
              <li
                key={user.rank}
                className={`p-3.5 sm:p-4 rounded-2xl flex items-center justify-between gap-3 transition-colors ${
                  isSelf
                    ? 'bg-sage-soft dark:bg-sage/15 border-2 border-sage-deep dark:border-sage-mid'
                    : 'bg-stone-soft/60 dark:bg-white/[0.03] border border-charcoal/[0.07] dark:border-white/[0.08] hover:border-sage/50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-bold text-xs font-mono tabular-nums ${
                      user.rank === 1
                        ? 'bg-sage-deep text-ivory'
                        : user.rank === 2
                        ? 'bg-stone text-charcoal'
                        : user.rank === 3
                        ? 'bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal'
                        : 'bg-charcoal/[0.06] dark:bg-white/[0.08] text-charcoal/70 dark:text-ivory/70'
                    }`}
                    aria-label={`Rank ${user.rank}`}
                  >
                    {user.rank}
                  </span>
                  <img
                    src={user.avatar}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-charcoal dark:text-ivory truncate">{user.name}</span>
                      {isSelf && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-sage-deep text-ivory font-bold font-mono shrink-0">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-charcoal/60 dark:text-ivory/60 mt-0.5">
                      <span className="truncate">{user.tag}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-sage-deep dark:text-sage-mid font-mono font-medium tabular-nums shrink-0">
                        <Flame className="w-3 h-3 text-sage-deep dark:text-sage-mid" />
                        {user.streak}d
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="metric-display text-xl text-charcoal dark:text-ivory">{metricFor(user)}</div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">{metricUnit}</div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
