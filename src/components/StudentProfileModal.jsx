import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Award,
  GraduationCap,
  Heart,
  Dumbbell,
  Brain,
  Edit3,
  Check,
  ShieldCheck,
  Flame,
  Activity
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const StudentProfileModal = ({ isOpen, onClose, profile, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(() => ({
    name: profile.name,
    major: profile.major,
    university: profile.university,
    age: profile.stats.age,
    weight: profile.stats.weight,
    height: profile.stats.height,
    bodyFat: profile.stats.bodyFat,
    gpa: profile.stats.gpa,
  }));

  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: profile.name,
        major: profile.major,
        university: profile.university,
        age: profile.stats?.age,
        weight: profile.stats?.weight,
        height: profile.stats?.height,
        bodyFat: profile.stats?.bodyFat,
        gpa: profile.stats?.gpa,
      });
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        sounds.playClick();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    sounds.playSuccess();
    onUpdateProfile({
      ...profile,
      name: formData.name,
      major: formData.major,
      university: formData.university,
      stats: {
        ...profile.stats,
        age: formData.age,
        weight: formData.weight,
        height: formData.height,
        bodyFat: formData.bodyFat,
        gpa: formData.gpa,
      },
    });
    setIsEditing(false);
  };

  const fieldClass = "w-full px-3 py-2 text-sm rounded-xl border border-charcoal/20 dark:border-white/[0.15] bg-stone-soft/60 dark:bg-[#1F221D] text-charcoal dark:text-ivory focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:outline-none";
  const labelClass = "text-[11px] font-semibold text-charcoal/60 dark:text-ivory/75 mb-1 block";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="profile-modal-title">
      <button className="absolute inset-0 cursor-default" aria-label="Close profile" onClick={() => { sounds.playClick(); onClose(); }} tabIndex={-1} />
      <div ref={dialogRef} className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FAF9F5] dark:bg-[#1F221D] rounded-2xl border border-charcoal/10 dark:border-white/10 shadow-card dark:shadow-card-dark">

        <div className="relative h-44 bg-charcoal flex items-end justify-between p-6">
          <button
            ref={closeButtonRef}
            onClick={() => { sounds.playClick(); onClose(); }}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-slate-200 hover:text-white hover:bg-white/20 transition-colors focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:outline-none"
            aria-label="Close profile"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative -mb-12 flex items-center gap-4">
            <img
              src={profile.avatar}
              alt=""
              className="w-24 h-24 rounded-2xl object-cover ring-2 ring-sage-deep"
            />
            <div className="text-white pb-1">
              <h3 id="profile-modal-title" className="text-lg font-bold">{profile.name}</h3>
              <p className="text-xs text-slate-300">{profile.year}</p>
            </div>
          </div>

          <button
            onClick={() => { sounds.playClick(); setIsEditing(!isEditing); }}
            className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-sage hover:bg-sage-mid text-charcoal backdrop-blur-md flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:outline-none"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Cancel' : 'Edit stats'}</span>
          </button>
        </div>

        <div className="pt-16 p-6 space-y-6">
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass} htmlFor="profile-name">Student name</label>
                  <input id="profile-name" type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={fieldClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="profile-gpa">GPA</label>
                  <input id="profile-gpa" type="text" value={formData.gpa} onChange={(e) => setFormData({ ...formData, gpa: e.target.value })} className={fieldClass} />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="profile-major">Major & department</label>
                <input id="profile-major" type="text" value={formData.major} onChange={(e) => setFormData({ ...formData, major: e.target.value })} className={fieldClass} />
              </div>

              <div>
                <label className={labelClass} htmlFor="profile-university">University</label>
                <input id="profile-university" type="text" value={formData.university} onChange={(e) => setFormData({ ...formData, university: e.target.value })} className={fieldClass} />
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className={labelClass} htmlFor="profile-age">Age</label>
                  <input id="profile-age" type="text" value={formData.age ?? ''} onChange={(e) => setFormData({ ...formData, age: e.target.value })} className="w-full px-2 py-1.5 text-sm rounded-lg border border-charcoal/20 dark:border-white/[0.15] bg-stone-soft/60 dark:bg-[#1F221D] text-charcoal dark:text-ivory focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:outline-none" />
                </div>
                <div>
                  <label className={labelClass} htmlFor="profile-weight">Weight</label>
                  <input id="profile-weight" type="text" value={formData.weight ?? ''} onChange={(e) => setFormData({ ...formData, weight: e.target.value })} className="w-full px-2 py-1.5 text-sm rounded-lg border border-charcoal/20 dark:border-white/[0.15] bg-stone-soft/60 dark:bg-[#1F221D] text-charcoal dark:text-ivory focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:outline-none" />
                </div>
                <div>
                  <label className={labelClass} htmlFor="profile-height">Height</label>
                  <input id="profile-height" type="text" value={formData.height ?? ''} onChange={(e) => setFormData({ ...formData, height: e.target.value })} className="w-full px-2 py-1.5 text-sm rounded-lg border border-charcoal/20 dark:border-white/[0.15] bg-stone-soft/60 dark:bg-[#1F221D] text-charcoal dark:text-ivory focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:outline-none" />
                </div>
                <div>
                  <label className={labelClass} htmlFor="profile-bf">Body fat</label>
                  <input id="profile-bf" type="text" value={formData.bodyFat ?? ''} onChange={(e) => setFormData({ ...formData, bodyFat: e.target.value })} className="w-full px-2 py-1.5 text-sm rounded-lg border border-charcoal/20 dark:border-white/[0.15] bg-stone-soft/60 dark:bg-[#1F221D] text-charcoal dark:text-ivory focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:outline-none" />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 text-sm font-semibold rounded-xl bg-stone-soft dark:bg-white/[0.06] text-charcoal/60 dark:text-ivory/75 hover:bg-slate-200 dark:hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:outline-none">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 text-sm font-bold rounded-xl bg-sage hover:bg-sage-mid text-charcoal focus-visible:ring-2 focus-visible:ring-sage-deep focus-visible:outline-none">
                  Save changes
                </button>
              </div>
            </form>
          ) : (
            <>
              <div>
                <p className="text-sm text-charcoal/75 dark:text-ivory/85 font-medium">
                  {profile.major} · <span className="text-charcoal/60 dark:text-ivory/60">{profile.university}</span>
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {(profile.tags || []).map((t) => (
                    <span key={t} className="text-xs font-mono px-2 py-0.5 rounded-lg bg-sage/10 dark:bg-sage/10 text-sage-deep dark:text-sage-mid border border-amber-400/30">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center p-3.5 rounded-2xl bg-stone-soft/60 dark:bg-white/[0.04] border border-charcoal/[0.08] dark:border-white/10 font-mono">
                <div>
                  <div className="text-[11px] text-charcoal/60 dark:text-ivory/75 uppercase">Age</div>
                  <div className="text-sm font-bold text-charcoal dark:text-ivory">{profile.stats.age}</div>
                </div>
                <div>
                  <div className="text-[11px] text-charcoal/60 dark:text-ivory/75 uppercase">Weight</div>
                  <div className="text-sm font-bold text-charcoal dark:text-ivory">{profile.stats.weight}</div>
                </div>
                <div>
                  <div className="text-[11px] text-charcoal/60 dark:text-ivory/75 uppercase">Height</div>
                  <div className="text-sm font-bold text-charcoal dark:text-ivory">{profile.stats.height}</div>
                </div>
                <div>
                  <div className="text-[11px] text-charcoal/60 dark:text-ivory/75 uppercase">Fat %</div>
                  <div className="text-sm font-bold text-sage-deep dark:text-sage-mid">{profile.stats.bodyFat}</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-sage/10 dark:bg-sage/10 border border-amber-400/30 text-sm space-y-1">
                <div className="font-bold text-sage-deep dark:text-sage-mid flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Academic presentation ready</span>
                </div>
                <p className="text-charcoal/75 dark:text-ivory/75 text-[13px] leading-relaxed">
                  All habit states, timer blocks, workout sessions, and meals are synchronized to this browser's localStorage and stay responsive for live demonstrations.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};