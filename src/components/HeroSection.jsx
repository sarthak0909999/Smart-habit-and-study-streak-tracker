import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowDown, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { CursorDrivenParticleTypography } from './CursorDrivenParticleTypography';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const MODULES = [
  { id: '01', label: 'STUDIES', metric: '4.2 hrs today • 18 cards reviewed', icon: 'chart' },
  { id: '02', label: 'HABITS', metric: '14 day streak • 8/10 complete', icon: 'grid' },
  { id: '03', label: 'FITNESS', metric: '14,850 steps • 148.5% goal • 50m active', icon: 'ring' },
  { id: '04', label: 'NUTRITION', metric: '2,450 kcal • Hydration target met', icon: 'glass' },
  { id: '05', label: 'FOCUS', metric: '90m session scheduled • 3:2:1 streak', icon: 'timer' },
];

export const HeroSection = ({ onExplore, soundEnabled, setSoundEnabled }) => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [prefersReducedMotionVal, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setPrefersReducedMotion(true);
      return;
    }
    setPrefersReducedMotion(false);

    let cursorFrame = null;

    const onMouseMoveThrottled = (e) => {
      if (cursorFrame) return;
      cursorFrame = requestAnimationFrame(() => {
        cursorFrame = null;
        setCursorPos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', onMouseMoveThrottled, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMoveThrottled);
      if (cursorFrame) cancelAnimationFrame(cursorFrame);
    };
  }, []);

  const toggleSound = useCallback(() => {
    const next = !soundEnabled;
    if (setSoundEnabled) setSoundEnabled(next);
    sounds.toggleSound(next);
    if (next) sounds.playClick();
  }, [soundEnabled, setSoundEnabled]);

  const go = useCallback(
    (hash) => (e) => {
      e.preventDefault();
      sounds.playClick();
      window.history.pushState(null, '', hash);
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    []
  );

  const headlineText1 = 'BUILD YOUR LIFE.';
  const headlineText2 = 'OWN YOUR PROGRESS.';

  return (
    <section id="top" className="relative w-full min-h-[100svh] flex flex-col bg-[#F2EFE9] dark:bg-[#0E0E0C] text-[#141413] dark:text-[#F2EFE9] overflow-hidden">
      {/* Eyebrow / status badges */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center gap-3 mt-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#DFDBD0] dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1A1D18] px-4 py-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#6E6A5C] dark:text-[#B3B8AE]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          MODULE 00 // THE PERSONAL LIFE OPERATING SYSTEM
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#DFDBD0] dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1A1D18] px-4 py-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#141413] dark:text-[#F2EFE9]">
          <Volume2 className="w-3.5 h-3.5" />
          SOUND ON
        </span>
      </div>

      {/* Centered hero block */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16">
        <div className="flex flex-col items-center gap-8">
          {/* Headline */}
          <h1 className="relative w-full max-w-4xl font-display uppercase leading-[0.92] tracking-[-0.015em] text-[clamp(3rem,8vw,6rem)] text-[#141413] dark:text-[#F2EFE9]">
            <span className="block relative">
              <span className="block">BUILD YOUR LIFE.</span>
              <span className="absolute inset-x-0 top-0 bottom-0 flex items-center justify-center pointer-events-none">
                <CursorDrivenParticleTypography
                  text={headlineText1}
                  className="w-full h-40"
                  fontSize={140}
                  particleSize={1.5}
                  particleDensity={6}
                  dispersionStrength={15}
                  returnSpeed={0.08}
                  color="#141413"
                />
              </span>
            </span>
            <span className="block relative">
              <span className="block text-[#6E6A5C] dark:text-[#B3B8AE]">OWN YOUR PROGRESS.</span>
              <span className="absolute inset-x-0 top-0 bottom-0 flex items-center justify-center pointer-events-none">
                <CursorDrivenParticleTypography
                  text={headlineText2}
                  className="w-full h-40"
                  fontSize={140}
                  particleSize={1.5}
                  particleDensity={6}
                  dispersionStrength={15}
                  returnSpeed={0.08}
                  color="#6E6A5C"
                />
              </span>
            </span>
          </h1>

          {/* Subcopy */}
          <p className="mt-2 max-w-xl text-base sm:text-lg text-[#141413]/70 dark:text-[#F2EFE9]/70 leading-relaxed">
            Track your studies, habits, fitness, nutrition and focus. Build consistency through measurable progress.
          </p>

          {/* CTAs */}
          <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-center">
            <button
              onClick={go('#dashboard')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141413] text-[#F2EFE9] px-6 py-3.5 font-bold text-sm tracking-[0.1em] uppercase transition-all duration-300 hover:bg-[#2A2A28] focus-visible:outline-none"
            >
              <span>Explore your dashboard</span>
              <ArrowDown className="w-4 h-4" />
            </button>
            <button
              onClick={go('#pomodoro')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DFDBD0] dark:border-white/10 px-6 py-3.5 font-bold text-sm tracking-[0.1em] uppercase text-[#141413] dark:text-[#F2EFE9] hover:bg-[#141413]/5 dark:hover:bg-[#F2EFE9]/10 transition-all duration-300 focus-visible:outline-none"
            >
              <span>Start focus session</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 5-card module strip */}
      <div id="modules" className="relative z-10 border-t border-[#DFDBD0] dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1A1D18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MODULES.map((m) => (
              <div
                key={m.id}
                className="min-h-[118px] rounded-2xl border border-[#DFDBD0] dark:border-white/10 bg-[#F2EFE9] dark:bg-[#0E0E0C] p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#6E6A5C] dark:text-[#B3B8AE]">{m.id}.</div>
                  <div className="mt-2 font-display uppercase text-xl font-bold tracking-tight text-[#141413] dark:text-[#F2EFE9]">{m.label}</div>
                  <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#141413]/70 dark:text-[#F2EFE9]/70">{m.metric}</div>
                </div>
                <div className="shrink-0 mt-1">
                  <svg className="w-5 h-5 text-sage-deep dark:text-sage-mid" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {m.icon === 'chart' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    )}
                    {m.icon === 'grid' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    )}
                    {m.icon === 'ring' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4a5 5 0 014.5-1.914 9.993 9.993 0 017.674 7.674A5 5 0 0120 12a5 5 0 01-5 5 5 5 0 01-5-5 1 1 0 112 0 3 3 0 003 3 3 3 0 003-3 1 1 0 112 0 7 7 0 00-11.674-3.674 5 5 0 01-1.914-4.5z" />
                    )}
                    {m.icon === 'glass' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1l-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    )}
                    {m.icon === 'timer' && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    )}
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
