import React from 'react';
import { Flame, Heart, Sparkles, GraduationCap, Github } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

const scrollToSection = (hash) => {
  sounds.playClick();
  const el = document.querySelector(hash);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
    const heading = el.querySelector('h2, h3') || el;
    heading?.focus?.({ preventScroll: true });
  }
};

export const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-charcoal/50 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 p-0.5 shadow-md">
              <div className="w-full h-full bg-charcoal rounded-[10px] flex items-center justify-center">
                <Flame className="w-4 h-4 text-emerald-400 fill-sage-mid" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-base text-white tracking-tight">
                Smart Life & Habit Tracker
              </span>
              <p className="text-xs text-charcoal/50">
                The Daily Operating System for High-Performing University Students
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <a 
              href="#dashboard" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#dashboard'); }}
              className="hover:text-emerald-400 transition-colors"
            >
              Dashboard
            </a>
            <a 
              href="#pomodoro" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#pomodoro'); }}
              className="hover:text-indigo-400 transition-colors"
            >
              Pomodoro
            </a>
            <a 
              href="#habits" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#habits'); }}
              className="hover:text-emerald-400 transition-colors"
            >
              Habit Checklist
            </a>
            <a 
              href="#fitness" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#fitness'); }}
              className="hover:text-sage-mid transition-colors"
            >
              Fitness & Steps
            </a>
            <a 
              href="#nutrition" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#nutrition'); }}
              className="hover:text-emerald-400 transition-colors"
            >
              Diet & Nutrition
            </a>
            <a 
              href="#analytics" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#analytics'); }}
              className="hover:text-indigo-400 transition-colors"
            >
              Analytics
            </a>
            <a 
              href="#leaderboard" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#leaderboard'); }}
              className="hover:text-sage-mid transition-colors"
            >
              Campus League
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal/60">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-400" />
            <span>Designed for University Academic Presentation Demos • Built with React & Vite</span>
          </div>

          <p className="italic text-charcoal/50 text-center sm:text-right">
            "Consistency is what transforms ordinary habits into extraordinary success"
          </p>
        </div>

      </div>
    </footer>
  );
};
