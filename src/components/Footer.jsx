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
    <footer className="w-full bg-[#F2EFE9] dark:bg-[#0E0E0C] text-[#141413] dark:text-[#F2EFE9] py-12 border-t border-[#DFDBD0] dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#DFDBD0] dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#8D9B83] dark:bg-sage-mid p-0.5 shadow-md">
              <div className="w-full h-full bg-[#141413] dark:bg-[#F2EFE9] rounded-[10px] flex items-center justify-center">
                <Flame className="w-4 h-4 text-[#F2EFE9] dark:text-[#141413]" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-base text-[#141413] dark:text-[#F2EFE9] tracking-tight">
                Smart habit and study streak tracker
              </span>
              <p className="text-xs text-[#6E6A5C] dark:text-[#B3B8AE]">
                The Daily Operating System for High-Performing University Students
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono tracking-[0.12em] uppercase text-[#6E6A5C] dark:text-[#B3B8AE]">
            <a 
              href="#dashboard" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#dashboard'); }}
              className="hover:text-[#141413] dark:hover:text-[#F2EFE9] transition-colors"
            >
              Dashboard
            </a>
            <a 
              href="#pomodoro" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#pomodoro'); }}
              className="hover:text-[#141413] dark:hover:text-[#F2EFE9] transition-colors"
            >
              Pomodoro
            </a>
            <a 
              href="#habits" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#habits'); }}
              className="hover:text-[#141413] dark:hover:text-[#F2EFE9] transition-colors"
            >
              Habit Checklist
            </a>
            <a 
              href="#fitness" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#fitness'); }}
              className="hover:text-[#141413] dark:hover:text-[#F2EFE9] transition-colors"
            >
              Fitness & Steps
            </a>
            <a 
              href="#nutrition" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#nutrition'); }}
              className="hover:text-[#141413] dark:hover:text-[#F2EFE9] transition-colors"
            >
              Diet & Nutrition
            </a>
            <a 
              href="#analytics" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#analytics'); }}
              className="hover:text-[#141413] dark:hover:text-[#F2EFE9] transition-colors"
            >
              Analytics
            </a>
            <a 
              href="#leaderboard" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#leaderboard'); }}
              className="hover:text-[#141413] dark:hover:text-[#F2EFE9] transition-colors"
            >
              Campus League
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono tracking-[0.16em] uppercase text-[#6E6A5C] dark:text-[#B3B8AE]">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#8D9B83] dark:text-sage-mid" />
            <span>Designed for University Academic Presentation Demos • Built with React & Vite</span>
          </div>

          <p className="italic text-[#6E6A5C] dark:text-[#B3B8AE] text-center sm:text-right">
            "Consistency is what transforms ordinary habits into extraordinary success"
          </p>
        </div>

      </div>
    </footer>
  );
};
