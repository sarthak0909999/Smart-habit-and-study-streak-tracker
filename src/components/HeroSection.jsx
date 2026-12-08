import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowDown, Flame, Brain, Footprints, Beef, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const HeroSection = ({ onExplore, streakCount, focusBlocks, steps, protein, isDemoData }) => {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const [muted, setMuted] = useState(true);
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

    // Cursor tracking for kinetic effects (throttled)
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

  const stats = [
    { label: 'Day streak', value: `${streakCount}`, unit: 'days', icon: Flame, href: '#dashboard' },
    { label: 'Focus blocks', value: `${focusBlocks}`, unit: 'today', icon: Brain, href: '#pomodoro' },
    { label: 'Steps logged', value: steps.toLocaleString(), unit: 'steps', icon: Footprints, href: '#fitness' },
    { label: 'Protein', value: `${protein}`, unit: 'grams', icon: Beef, href: '#nutrition' },
  ];

  return (
     <section className="relative w-full min-h-[100svh] flex flex-col bg-charcoal text-ivory overflow-hidden">
       <div ref={heroRef} className="absolute inset-0 will-change-transform" aria-hidden="true">
         <video
           ref={videoRef}
           className="w-full h-full object-cover transition-all duration-500"
           autoPlay
           loop
           muted={muted}
           playsInline
           preload="metadata"
           poster="/hero-bg.jpg"
         >
           <source src="/hero-video.mp4" type="video/mp4" />
         </video>
         <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/70 to-charcoal/20" />
         <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/30" />
         {/* Motion-blurred floating UI accents */}
         <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sage-mid/5 blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
         <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-indigo/5 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
       </div>

       <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-10 flex-1 flex flex-col justify-end">
         <div className="max-w-4xl">
           <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-ivory/60 mb-6 transition-all duration-300">
             Synopsis · Your life, measured
           </p>

           <h1 className="font-display uppercase leading-[0.92] tracking-[-0.015em] text-[clamp(3rem,8vw,6.25rem)] transition-all duration-500" aria-label="Build your life. Own your progress.">
             <span className="block transform transition-transform duration-700 hover:translate-y-[-5px]" aria-hidden="true">Build your life.</span>
             <span className="block text-sage-mid transform transition-transform duration-700 hover:translate-y-[-5px] delay-150" aria-hidden="true">Own your progress.</span>
           </h1>

           <p className="mt-7 max-w-xl text-base sm:text-lg text-ivory/75 leading-relaxed transition-all duration-300">
             Track your studies, habits, fitness, nutrition and focus. Build consistency through measurable progress.
           </p>

           <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:items-center">
             <a href="#dashboard" onClick={go('#dashboard')} className="btn-primary w-full sm:w-auto transition-transform duration-300 hover:scale-105">
               <span>Explore your dashboard</span>
               <ArrowDown className="w-4 h-4" />
             </a>
             <a href="#pomodoro" onClick={go('#pomodoro')} className="btn-secondary w-full sm:w-auto border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory/10 transition-transform duration-300 hover:scale-105">
               <span>Start focus session</span>
               <ArrowRight className="w-4 h-4" />
             </a>
           </div>
         </div>
       </div>

       <div className="relative z-10 border-t border-ivory/10 bg-charcoal/80 backdrop-blur-sm">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           {isDemoData && (
             <div className="pt-3 font-mono text-[11px] tracking-[0.18em] uppercase text-ivory/45">
               Sample student day
             </div>
           )}
           {streakCount === 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 divide-x divide-ivory/10">
               <div className="px-4 sm:px-6 py-4 sm:py-5">
                 <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-ivory/60">
                   <Flame className="w-3.5 h-3.5 text-sage-mid" />
                   <span>Day streak</span>
                 </div>
                 <div className="metric-display mt-2 text-2xl sm:text-3xl text-ivory">Day 1 starts today</div>
               </div>
               <a href="#pomodoro" onClick={go('#pomodoro')} className="px-4 sm:px-6 py-4 sm:py-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.1em] text-sage-mid hover:text-ivory transition-colors">
                 Start your first focus session <ArrowRight className="w-4 h-4" />
               </a>
             </div>
           ) : (
             <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-ivory/10">
               {stats.map((s) => {
                 const Icon = s.icon;
                 return (
                   <a
                     key={s.label}
                     href={s.href}
                     onClick={go(s.href)}
                     className="group px-4 sm:px-6 py-4 sm:py-5 transition-all duration-300 hover:bg-ivory/[0.04] hover:translate-x-1"
                   >
                     <div className="flex items-center justify-between gap-2">
                       <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-ivory/60">
                         <Icon className="w-3.5 h-3.5 text-sage-mid transition-transform duration-300 group-hover:scale-110" />
                         <span className="truncate">{s.label}</span>
                       </span>
                       <ArrowRight className="w-3.5 h-3.5 text-ivory/30 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-ivory/70" />
                     </div>
                     <div className="mt-2 flex items-baseline gap-2">
                       <span className="metric-display text-2xl sm:text-3xl text-ivory">{s.value}</span>
                       <span className="font-mono text-[11px] uppercase tracking-wider text-ivory/50">{s.unit}</span>
                     </div>
                   </a>
                 );
               })}
             </div>
           )}
         </div>
       </div>
     </section>
   );
};