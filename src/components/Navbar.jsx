import React, { useState, useEffect } from 'react';
import { Flame, Shield, Volume2, VolumeX, Sun, Moon, Sparkles, Menu, X, ChevronDown } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

const GROUPS = [
  { name: 'Today', href: '#dashboard', items: [] },
  { name: 'Study', href: '#pomodoro', items: [{ name: 'Focus sessions', href: '#pomodoro' }, { name: 'Habits', href: '#habits' }] },
  { name: 'Body', href: '#fitness', items: [{ name: 'Fitness & steps', href: '#fitness' }, { name: 'Nutrition', href: '#nutrition' }] },
  { name: 'Progress', href: '#analytics', items: [{ name: 'Analytics', href: '#analytics' }, { name: 'Campus ranks', href: '#leaderboard' }] },
];

export const Navbar = ({
  streakCount,
  graceDays,
  overallProgress,
  isDarkMode,
  setIsDarkMode,
  soundEnabled,
  setSoundEnabled,
  onResetDemoData,
  onOpenProfile,
  profile
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const over = !scrolled; // sitting on the dark cinematic hero

  const handleNavClick = (href) => {
    sounds.playClick();
    setMobileMenuOpen(false);
    setOpenGroup(null);
    window.history.pushState(null, '', href);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      const heading = element.querySelector('h2,h3') || element;
      heading.setAttribute?.('tabindex', '-1');
      heading.focus?.({ preventScroll: true });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-ivory/90 dark:bg-charcoal/90 backdrop-blur-md border-b border-black/[0.06] dark:border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => { e.preventDefault(); sounds.playClick(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-3 group shrink-0"
        >
          <span className="w-9 h-9 rounded-full bg-sage flex items-center justify-center transition-transform group-hover:-translate-y-0.5">
            <Flame className="w-4 h-4 text-charcoal" />
          </span>
          <span className="leading-none">
            <span className={`font-display text-xl tracking-[-0.02em] ${over ? (isDarkMode ? 'text-ivory' : 'text-charcoal') : 'text-charcoal dark:text-ivory'}`}>Smart habit and study streak tracker</span>
            <span className={`block font-mono text-[10px] tracking-[0.2em] uppercase mt-1 hidden sm:block ${over ? (isDarkMode ? 'text-ivory/50' : 'text-[#6E6A5C]') : 'text-[--muted]'}`}>
              Smart streak tracker · Daily OS
            </span>
          </span>
        </a>

        <nav className="hidden xl:flex items-center gap-1" aria-label="Sections">
          {GROUPS.map((group) => (
            <div
              key={group.name}
              className="relative"
              onMouseEnter={() => group.items.length && setOpenGroup(group.name)}
              onMouseLeave={() => setOpenGroup(null)}
            >
              <button
                onClick={() => group.items.length ? setOpenGroup(openGroup === group.name ? null : group.name) : handleNavClick(group.href)}
                onFocus={() => group.items.length && setOpenGroup(group.name)}
                aria-expanded={group.items.length ? openGroup === group.name : undefined}
                className={`flex items-center gap-1 px-3 py-2 rounded-full text-[13px] font-semibold transition-colors focus-visible:outline-none ${
                  over ? (isDarkMode ? 'text-ivory/80 hover:text-ivory' : 'text-charcoal/80 hover:text-charcoal') : 'text-charcoal/70 dark:text-ivory/70 hover:text-charcoal dark:hover:text-ivory'
                }`}
              >
                {group.name}
                {group.items.length > 0 && <ChevronDown className="w-3 h-3" />}
              </button>
              {group.items.length > 0 && openGroup === group.name && (
                <div className="absolute top-full left-0 pt-2 w-52">
                  <div className="rounded-2xl border border-black/[0.06] dark:border-white/10 bg-ivory dark:bg-[#1F221D] p-1.5 shadow-card dark:shadow-card-dark">
                    {group.items.map((item) => (
                      <button
                        key={item.href}
                        onClick={() => handleNavClick(item.href)}
                        className="w-full text-left px-3 py-2 rounded-xl text-[13px] font-medium text-charcoal dark:text-ivory hover:bg-sage/15 focus-visible:outline-none"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-charcoal text-ivory dark:bg-ivory dark:text-charcoal font-mono text-xs font-bold" title="Current streak">
            <Flame className="w-3.5 h-3.5 text-sage" />
            <span>{streakCount}d</span>
          </div>
          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sage/40 text-sage-deep dark:text-sage-mid font-mono text-xs font-semibold" title={`${graceDays} grace shields available`}>
            <Shield className="w-3.5 h-3.5" />
            <span>{graceDays}</span>
          </div>

          <button
            onClick={() => { const next = !soundEnabled; setSoundEnabled(next); sounds.toggleSound(next); if (next) sounds.playClick(); }}
            className={`p-2.5 rounded-full transition-colors focus-visible:outline-none ${over ? (isDarkMode ? 'text-ivory/80 hover:bg-ivory/10' : 'text-charcoal/70 hover:bg-[#141413]/5') : 'text-charcoal/70 dark:text-ivory/70 hover:bg-black/[0.04] dark:hover:bg-white/10'}`}
            title={soundEnabled ? 'Mute sound' : 'Enable sound'}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={() => { sounds.playClick(); setIsDarkMode(!isDarkMode); }}
            className={`p-2.5 rounded-full transition-colors focus-visible:outline-none ${over ? (isDarkMode ? 'text-ivory/80 hover:bg-ivory/10' : 'text-charcoal/70 hover:bg-[#141413]/5') : 'text-charcoal/70 dark:text-ivory/70 hover:bg-black/[0.04] dark:hover:bg-white/10'}`}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => { sounds.playStreak(); onResetDemoData(); }}
            className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border font-bold text-xs uppercase tracking-[0.08em] transition-colors focus-visible:outline-none ${
              over ? 'text-ivory border-ivory/25 hover:bg-ivory/10' : 'text-charcoal dark:text-ivory border-black/10 dark:border-white/15 hover:bg-black/[0.04] dark:hover:bg-white/5'
            }`}
            title="Reload demo data"
          >
            <Sparkles className="w-3.5 h-3.5 text-sage" />
            <span>Demo</span>
          </button>

          <button
            onClick={() => { sounds.playClick(); onOpenProfile(); }}
            className={`flex items-center gap-2 p-1 pr-2 rounded-full border transition-colors focus-visible:outline-none ${over ? (isDarkMode ? 'border-ivory/25 hover:border-ivory/60' : 'border-black/10 hover:border-[#141413]/40') : 'border-black/10 dark:border-white/10 hover:border-sage'}`}
            aria-label="Open profile"
          >
            <img
              src={profile?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
              alt=""
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className={`text-xs font-bold hidden 2xl:inline max-w-[90px] truncate ${over ? 'text-ivory' : 'text-charcoal dark:text-ivory'}`}>
              {profile?.name?.split(' ')[0]}
            </span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`xl:hidden p-2.5 rounded-full transition-colors focus-visible:outline-none ${over ? (isDarkMode ? 'text-ivory hover:bg-ivory/10' : 'text-charcoal hover:bg-[#141413]/5') : 'text-charcoal dark:text-ivory hover:bg-black/[0.04] dark:hover:bg-white/10'}`}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-ivory dark:bg-charcoal border-b border-black/[0.06] dark:border-white/10 px-4 pt-2 pb-5 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {GROUPS.map((group) => (
              <div key={group.name}>
                <button
                  onClick={() => group.items.length ? setOpenMobileGroup(openMobileGroup === group.name ? null : group.name) : handleNavClick(group.href)}
                  aria-expanded={group.items.length ? openMobileGroup === group.name : undefined}
                  className="w-full text-left px-3 py-3 rounded-2xl text-sm font-semibold text-charcoal dark:text-ivory bg-stone-soft/60 dark:bg-white/[0.04] flex items-center justify-between focus-visible:outline-none"
                >
                  <span>{group.name}</span>
                  {group.items.length > 0 && <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMobileGroup === group.name ? 'rotate-180' : ''}`} />}
                </button>
                {group.items.length > 0 && openMobileGroup === group.name && (
                  <div className="mt-1 space-y-1 pl-2">
                    {group.items.map((item) => (
                      <button
                        key={item.href}
                        onClick={() => handleNavClick(item.href)}
                        className="w-full text-left px-3 py-2 rounded-xl text-[13px] font-medium text-charcoal/70 dark:text-ivory/70 hover:bg-sage/15 focus-visible:outline-none"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-[--muted]">PROGRESS <span className="text-sage-deep dark:text-sage-mid font-bold">{overallProgress}%</span></span>
            <button
              onClick={() => { sounds.playStreak(); onResetDemoData(); setMobileMenuOpen(false); }}
              className="text-xs font-bold uppercase tracking-[0.08em] text-charcoal dark:text-ivory px-3 py-2 rounded-full border border-black/10 dark:border-white/15 focus-visible:outline-none"
            >
              Reload demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};