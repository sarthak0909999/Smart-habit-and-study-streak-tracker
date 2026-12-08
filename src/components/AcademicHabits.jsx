import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Plus, 
  Trash2, 
  BookOpen, 
  Flame, 
  Sparkles, 
  Tag, 
  Clock, 
  Filter
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';

export const AcademicHabits = ({ habits, onToggleHabit, onAddHabit, onDeleteHabit }) => {
  const [filter, setFilter] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Academic');
  const [newPriority, setNewPriority] = useState('High');
  const [newEstMin, setNewEstMin] = useState(30);

  const categories = ['All', 'Academic', 'Reading', 'Health', 'Mindset'];

  const filteredHabits = habits.filter(h => {
    if (filter === 'All') return true;
    return h.category === filter;
  });

  const completedCount = habits.filter(h => h.completed).length;
  const totalCount = habits.length;

  const handleToggle = (id) => {
    const item = habits.find(h => h.id === id);
    if (item && !item.completed) {
      sounds.playSuccess();
      // If this completes all tasks, celebrate!
      if (completedCount + 1 === totalCount) {
        sounds.playStreak();
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } else {
      sounds.playClick();
    }
    onToggleHabit(id);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    sounds.playClick();
    onAddHabit({
      title: newTitle.trim(),
      category: newCategory,
      priority: newPriority,
      estimatedMin: Number(newEstMin) || 25
    });

    setNewTitle('');
    setShowAddForm(false);
  };

  return (
    <div id="habits" className="bg-[#FAF9F5] dark:bg-[#1F221D] rounded-3xl p-6 sm:p-8 border border-charcoal/[0.08] dark:border-white/[0.08] shadow-card-soft">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-charcoal/[0.07] dark:border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-sage-soft text-sage-deep dark:bg-sage/15 dark:text-sage-mid">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-charcoal dark:text-ivory flex items-center gap-2">
              <span>Daily Academic Checklist</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-sage/15 text-sage-deep dark:text-sage-mid font-mono">
                {completedCount}/{totalCount} Completed
              </span>
            </h3>
            <p className="text-xs text-charcoal/60 dark:text-ivory/60">
              Daily syllabus revision, problem sets, textbook reading & research blocks.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setShowAddForm(!showAddForm);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-charcoal hover:bg-sage-deep text-white text-xs font-semibold shadow-card transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{showAddForm ? 'Close Form' : 'Add Academic Task'}</span>
        </button>
      </div>

      {/* Add Task Expandable Drawer */}
      {showAddForm && (
        <form onSubmit={handleCreate} className="my-6 p-5 rounded-2xl bg-stone-soft/60 dark:bg-white/[0.05] border border-indigo-100 dark:border-sage/25/60 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-sage-deep dark:text-sage-mid uppercase tracking-wide">
              Create New University Habit / Task
            </span>
            <span className="text-[11px] text-charcoal/50">Press enter to save</span>
          </div>

          <input
            type="text"
            required
            id="habit-title" aria-label="Habit or task title"
            placeholder="e.g., Code Binary Tree Inversion & BFS in LeetCode"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl text-sm border border-charcoal/20 dark:border-white/[0.15] bg-[#FAF9F5] dark:bg-[#1F221D] text-charcoal dark:text-ivory focus:outline-none focus:ring-2 focus:ring-sage-deep"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-charcoal/60 dark:text-ivory/75 mb-1 block" htmlFor="habit-category">Category</label>
              <select
                id="habit-category" value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-charcoal/20 dark:border-white/[0.15] bg-[#FAF9F5] dark:bg-[#1F221D] text-charcoal dark:text-ivory"
              >
                <option value="Academic">Academic</option>
                <option value="Reading">Reading</option>
                <option value="Health">Health</option>
                <option value="Mindset">Mindset</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-charcoal/60 dark:text-ivory/75 mb-1 block" htmlFor="habit-priority">Priority</label>
              <select
                id="habit-priority" value={newPriority}
                onChange={(e) => setNewPriority(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-charcoal/20 dark:border-white/[0.15] bg-[#FAF9F5] dark:bg-[#1F221D] text-charcoal dark:text-ivory"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-charcoal/60 dark:text-ivory/75 mb-1 block" htmlFor="habit-est">Est. Minutes</label>
              <input
                type="number"
                min="5"
                max="180"
                id="habit-est" value={newEstMin}
                onChange={(e) => setNewEstMin(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-charcoal/20 dark:border-white/[0.15] bg-[#FAF9F5] dark:bg-[#1F221D] text-charcoal dark:text-ivory"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-charcoal/60 dark:text-ivory/75 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-charcoal hover:bg-sage-deep text-white"
            >
              Save Habit
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 py-4 overflow-x-auto">
        <Filter className="w-3.5 h-3.5 text-charcoal/50 mr-1" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sounds.playClick();
              setFilter(cat);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              filter === cat
                ? 'bg-slate-900 text-white dark:bg-ivory dark:text-charcoal shadow-sm'
                : 'bg-stone-soft text-charcoal/60 dark:bg-white/[0.06] dark:text-ivory/60 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Habits List */}
      <div className="space-y-3 pt-2">
        {filteredHabits.length === 0 ? (
          <div className="p-8 text-center text-charcoal/60 dark:text-ivory/75 text-xs font-medium">
            No habits found in "{filter}". Click "Add Academic Task" to create one.
          </div>
        ) : (
          filteredHabits.map((habit) => (
            <div
              key={habit.id}
              className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 group ${
                habit.completed
                  ? 'bg-sage-soft/40 border-sage/40/80 dark:bg-sage/15/20 dark:border-sage/25/40'
                  : 'bg-stone-soft/60 border-charcoal/[0.07] dark:bg-white/[0.04] dark:border-white/[0.08] hover:border-charcoal/20 dark:hover:border-slate-700'
              }`}
            >
              {/* Checkbox & Details */}
              <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-4">
                <button
                  onClick={() => handleToggle(habit.id)}
                  className="focus:outline-none transition-transform active:scale-90"
                  aria-label={habit.completed ? "Mark incomplete" : "Mark complete"}
                >
                  {habit.completed ? (
                    <div className="w-6 h-6 rounded-lg bg-sage-deep flex items-center justify-center text-white shadow-card">
                      <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-lg border-2 border-charcoal/20 dark:border-white/25 hover:border-sage-deep dark:hover:border-emerald-400 transition-colors" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-sm font-semibold transition-all ${
                      habit.completed 
                        ? 'line-through text-charcoal/60 dark:text-ivory/75' 
                        : 'text-charcoal dark:text-ivory'
                    }`}>
                      {habit.title}
                    </span>

                    {/* Priority badge */}
                    <span className={`text-[11px] px-1.5 py-0.5 rounded font-mono font-bold ${
                      habit.priority === 'High'
                        ? 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300'
                        : habit.priority === 'Medium'
                        ? 'bg-sage-soft text-sage-deep dark:bg-charcoal dark:text-sage-mid'
                        : 'bg-stone-soft text-charcoal/70 dark:bg-white/[0.06] dark:text-ivory/70'
                    }`}>
                      {habit.priority}
                    </span>

                    {/* Category tag */}
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-white/[0.06] text-charcoal/60 dark:text-ivory/60 font-medium">
                      {habit.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] text-charcoal/60 dark:text-ivory/60 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-charcoal/50" />
                      ~{habit.estimatedMin} mins
                    </span>
                    <span className="flex items-center gap-1 text-sage-deep dark:text-sage-mid font-mono font-medium">
                      <Flame className="w-3 h-3 fill-sage-deep text-sage-deep" />
                      {habit.streak}d streak
                    </span>
                  </div>
                </div>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => {
                  sounds.playClick();
                  onDeleteHabit(habit.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-2 text-charcoal/50 hover:text-red-500 rounded-lg transition-all"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
