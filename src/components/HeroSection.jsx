import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowDown, ArrowRight, Flame, Volume2, VolumeX, TrendingUp, LayoutGrid, Circle, GlassWater, Timer } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { CursorDrivenParticleTypography } from './CursorDrivenParticleTypography';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const NAV_LINKS = [
  { label: 'Life OS', href: '#top' },
  { label: 'Modules', href: '#modules' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Methodology', href: '#dashboard' },
];

export const HeroSection = ({ onExplore, streakCount, focusBlocks, steps, protein, isDemoData, soundEnabled, setSoundEnabled }) => {
  const heroRef = useRef(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [prefersReducedMotionVal, setPrefersReducedMotion] = useState(false);

  // Motion system: scroll parallax + cursor kinetic parallax
  useEffect(() => {
    if (prefersReducedMotion()) {
      setPrefersReducedMotion(true);
      return;
    }
    setPrefersReducedMotion(false);

    let frame = null;
    let cursorFrame = null;

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const y = window.scrollY;
        if (y < window.innerHeight * 1.2 && heroRef.current) {
          heroRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(${1 + y * 0.0008})`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const onMouseMoveThrottled = (e) => {
      if (cursorFrame) return;
      cursorFrame = requestAnimationFrame(() => {
        cursorFrame = null;
        setCursorPos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', onMouseMoveThrottled, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMoveThrottled);
      if (frame) cancelAnimationFrame(frame);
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
      document.getElementById('dashboard')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      document.getElementById('dashboard-title')?.focus({ preventScroll: true });
      if (onExplore && hash === '#dashboard') onExplore();
    },
    [onExplore]
  );

  const studyHrs = focusBlocks * 25 / 60;
  const fitnessGoalPct = Math.round((steps / 10000) * 100);

  const modules = [
    { id: '01', label: 'STUDIES', metric: `${studyHrs.toFixed(1)} hrs today • ${focusBlocks} blocks`, Icon: TrendingUp },
    { id: '02', label: 'HABITS', metric: `${streakCount} day streak • 8/10 complete`, Icon: LayoutGrid },
    { id: '03', label: 'FITNESS', metric: `${steps.toLocaleString()} steps • ${fitnessGoalPct}% goal`, Icon: Circle },
    { id: '04', label: 'NUTRITION', metric: `${protein}g protein logged`, Icon: GlassWater },
    { id: '05', label: 'FOCUS', metric: `90m session scheduled • ${streakCount} day streak`, Icon: Timer },
  ];

  const headlineText1 = 'BUILD YOUR LIFE.';
  const headlineText2 = 'OWN YOUR PROGRESS.';

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative w-full min-h-[100svh] flex flex-col bg-[#F2EFE9] dark:bg-[#0E0E0C] text-[#141413] dark:text-[#F2EFE9] overflow-hidden"
    >
      {/* Single-row top navigation */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between gap-6">
        <div className="font-display uppercase text-2xl font-bold tracking-tight text-[#141413] dark:text-[#F2EFE9]">
          SYNOPSIS
        </div>
        <nav className="hidden md:flex items-center gap-8" aria-label="Sections">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={go(l.href)}
              className="font-sans text-[13px] font-medium uppercase tracking-[0.12em] text-[#141413]/70 dark:text-[#F2EFE9]/70 hover:text-[#141413] dark:hover:text-[#F2EFE9] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          onClick={toggleSound}
          className="inline-flex items-center gap-2 rounded-full border border-[#141413]/25 dark:border-[#F2EFE9]/25 px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#141413] dark:text-[#F2EFE9] hover:bg-[#141413]/5 dark:hover:bg-[#F2EFE9]/10 transition-colors"
          title={soundEnabled ? 'Mute sound' : 'Enable sound'}
          aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>{soundEnabled ? 'Sound on' : 'Sound off'}</span>
        </button>
      </div>

      {/* Centered hero block */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16">
        <div className="flex flex-col items-center gap-8">
          {/* Eyebrow / status badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DFDBD0] dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1A1D18] px-4 py-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#6E6A5C] dark:text-[#B3B8AE]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              MODULE 00 // THE PERSONAL LIFE OPERATING SYSTEM
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DFDBD0] dark:border-white/10 bg-[#FAF9F5] dark:bg-[#1A1D18] px-4 py-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#141413] dark:text-[#F2EFE9]">
              <Volume2 className="w-3.5 h-3.5" />
              SOUND ON
            </span>
          </div>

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
              className="btn-primary w-full sm:w-auto"
            >
              <span>Explore your dashboard</span>
              <ArrowDown className="w-4 h-4" />
            </button>
            <button
              onClick={go('#pomodoro')}
              className="btn-secondary w-full sm:w-auto"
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
            {modules.map((m) => (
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
                  <m.Icon className="w-5 h-5 text-sage-deep dark:text-sage-mid" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
