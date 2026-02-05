'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Target,
    Plus,
    Filter,
    ChevronDown,
    CheckCircle2,
    Circle,
    Clock,
    Calendar,
    MoreHorizontal,
    Trash2,
    Edit2,
    X
} from 'lucide-react';
import { sampleGoals } from '@/lib/mockData';
import { Goal, Task } from '@/types';

const categoryColors: Record<string, string> = {
    academic: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    career: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    fitness: 'bg-green-500/20 text-green-400 border-green-500/30',
    health: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    personal: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    social: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
};

const priorityColors: Record<string, string> = {
    urgent: 'bg-red-500/20 text-red-400',
    high: 'bg-orange-500/20 text-orange-400',
    medium: 'bg-yellow-500/20 text-yellow-400',
    low: 'bg-gray-500/20 text-gray-400',
};

export default function GoalsPage() {
    const [goals, setGoals] = useState<Goal[]>(sampleGoals);
    const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
    const [showAddGoal, setShowAddGoal] = useState(false);
    const [filter, setFilter] = useState<string>('all');

    const filteredGoals = filter === 'all'
        ? goals
        : goals.filter(g => g.category === filter);

    const toggleTask = (goalId: string, taskId: string) => {
        setGoals(goals.map(goal => {
            if (goal.id === goalId) {
                const updatedTasks = goal.tasks.map(task =>
                    task.id === taskId ? { ...task, completed: !task.completed } : task
                );
                const completedCount = updatedTasks.filter(t => t.completed).length;
                const progress = Math.round((completedCount / updatedTasks.length) * 100);
                return { ...goal, tasks: updatedTasks, progress };
            }
            return goal;
        }));
    };

    return (
        <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
            >
                <div>
                    <h1 className="font-display text-3xl md:text-4xl font-bold flex items-center gap-3">
                        <Target className="w-8 h-8 text-[var(--primary)]" />
                        My Goals
                    </h1>
                    <p className="text-[var(--text-secondary)] mt-1">
                        {goals.length} goals · {goals.reduce((acc, g) => acc + g.tasks.filter(t => !t.completed).length, 0)} tasks remaining
                    </p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <button className="btn-secondary flex items-center gap-2">
                            <Filter className="w-4 h-4" />
                            Filter
                            <ChevronDown className="w-4 h-4" />
                        </button>
                    </div>
                    <button
                        onClick={() => setShowAddGoal(true)}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Goal
                    </button>
                </div>
            </motion.div>

            {/* Category Filters */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-wrap gap-2 mb-6"
            >
                {['all', 'academic', 'career', 'fitness', 'health', 'personal'].map((category) => (
                    <button
                        key={category}
                        onClick={() => setFilter(category)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === category
                                ? 'bg-[var(--primary)] text-white'
                                : 'bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:bg-[var(--bg-glass-hover)]'
                            }`}
                    >
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                ))}
            </motion.div>

            {/* Goals Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {filteredGoals.map((goal, index) => (
                        <motion.div
                            key={goal.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass-card p-6 cursor-pointer hover-lift"
                            onClick={() => setSelectedGoal(goal)}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <span className={`text-xs px-2 py-1 rounded-full border ${categoryColors[goal.category]}`}>
                                    {goal.category}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[goal.priority]}`}>
                                    {goal.priority}
                                </span>
                            </div>

                            <h3 className="font-display text-xl font-semibold mb-2 text-[var(--text-primary)]">
                                {goal.title}
                            </h3>
                            <p className="text-sm text-[var(--text-tertiary)] mb-4 line-clamp-2">
                                {goal.description}
                            </p>

                            {/* Progress */}
                            <div className="mb-4">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-[var(--text-secondary)]">Progress</span>
                                    <span className="font-semibold">{goal.progress}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-bar__fill" style={{ width: `${goal.progress}%` }} />
                                </div>
                            </div>

                            {/* Tasks Preview */}
                            <div className="space-y-2">
                                {goal.tasks.slice(0, 3).map((task) => (
                                    <div
                                        key={task.id}
                                        className="flex items-center gap-2 text-sm"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleTask(goal.id, task.id);
                                        }}
                                    >
                                        {task.completed ? (
                                            <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                                        ) : (
                                            <Circle className="w-4 h-4 text-[var(--text-tertiary)]" />
                                        )}
                                        <span className={task.completed ? 'line-through text-[var(--text-tertiary)]' : 'text-[var(--text-secondary)]'}>
                                            {task.title}
                                        </span>
                                    </div>
                                ))}
                                {goal.tasks.length > 3 && (
                                    <p className="text-xs text-[var(--text-tertiary)]">
                                        +{goal.tasks.length - 3} more tasks
                                    </p>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--border)]">
                                <div className="flex items-center gap-2 text-sm text-[var(--text-tertiary)]">
                                    <Clock className="w-4 h-4" />
                                    {goal.tasks.filter(t => !t.completed).length} remaining
                                </div>
                                {goal.deadline && (
                                    <div className="flex items-center gap-2 text-sm text-[var(--text-tertiary)]">
                                        <Calendar className="w-4 h-4" />
                                        {new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Add Goal Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: filteredGoals.length * 0.05 }}
                    className="glass-card p-6 flex flex-col items-center justify-center min-h-[300px] cursor-pointer border-2 border-dashed border-[var(--border)] hover:border-[var(--primary)] transition-colors"
                    onClick={() => setShowAddGoal(true)}
                >
                    <div className="w-16 h-16 rounded-full bg-[var(--bg-glass)] flex items-center justify-center mb-4">
                        <Plus className="w-8 h-8 text-[var(--text-tertiary)]" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[var(--text-secondary)]">
                        Create New Goal
                    </h3>
                    <p className="text-sm text-[var(--text-tertiary)] text-center mt-2">
                        Set a new goal and break it down into actionable tasks
                    </p>
                </motion.div>
            </div>

            {/* Goal Detail Modal */}
            <AnimatePresence>
                {selectedGoal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedGoal(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="glass-card p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <div className="flex gap-2 mb-3">
                                        <span className={`text-xs px-2 py-1 rounded-full border ${categoryColors[selectedGoal.category]}`}>
                                            {selectedGoal.category}
                                        </span>
                                        <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[selectedGoal.priority]}`}>
                                            {selectedGoal.priority}
                                        </span>
                                    </div>
                                    <h2 className="font-display text-2xl font-bold">{selectedGoal.title}</h2>
                                    <p className="text-[var(--text-secondary)] mt-2">{selectedGoal.description}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedGoal(null)}
                                    className="p-2 hover:bg-[var(--bg-glass)] rounded-lg"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Progress */}
                            <div className="mb-6">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-[var(--text-secondary)]">Overall Progress</span>
                                    <span className="font-semibold">{selectedGoal.progress}%</span>
                                </div>
                                <div className="progress-bar h-3">
                                    <div className="progress-bar__fill" style={{ width: `${selectedGoal.progress}%` }} />
                                </div>
                            </div>

                            {/* Tasks */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold">Tasks</h3>
                                    <button className="text-sm text-[var(--primary-light)] hover:underline flex items-center gap-1">
                                        <Plus className="w-4 h-4" />
                                        Add Task
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    {selectedGoal.tasks.map((task) => (
                                        <div
                                            key={task.id}
                                            className="flex items-center gap-3 p-4 bg-[var(--bg-glass)] rounded-xl hover:bg-[var(--bg-glass-hover)] transition-colors cursor-pointer"
                                            onClick={() => toggleTask(selectedGoal.id, task.id)}
                                        >
                                            {task.completed ? (
                                                <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />
                                            ) : (
                                                <Circle className="w-5 h-5 text-[var(--text-tertiary)]" />
                                            )}
                                            <div className="flex-1">
                                                <span className={task.completed ? 'line-through text-[var(--text-tertiary)]' : 'text-[var(--text-primary)]'}>
                                                    {task.title}
                                                </span>
                                                <div className="flex gap-4 mt-1 text-xs text-[var(--text-tertiary)]">
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-3 h-3" />
                                                        {task.estimatedMinutes} min
                                                    </span>
                                                    <span className={`px-1.5 py-0.5 rounded ${task.energyRequired === 'high' ? 'bg-red-500/20 text-red-400' :
                                                            task.energyRequired === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                                'bg-green-500/20 text-green-400'
                                                        }`}>
                                                        {task.energyRequired} energy
                                                    </span>
                                                </div>
                                            </div>
                                            <button className="p-2 hover:bg-[var(--bg-glass)] rounded-lg">
                                                <MoreHorizontal className="w-4 h-4 text-[var(--text-tertiary)]" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 mt-6 pt-6 border-t border-[var(--border)]">
                                <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                                    <Edit2 className="w-4 h-4" />
                                    Edit Goal
                                </button>
                                <button className="btn-secondary flex items-center justify-center gap-2 text-red-400 hover:bg-red-500/10">
                                    <Trash2 className="w-4 h-4" />
                                    Delete
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Add Goal Modal */}
            <AnimatePresence>
                {showAddGoal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                        onClick={() => setShowAddGoal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="glass-card p-8 max-w-lg w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-display text-2xl font-bold">Create New Goal</h2>
                                <button
                                    onClick={() => setShowAddGoal(false)}
                                    className="p-2 hover:bg-[var(--bg-glass)] rounded-lg"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Goal Title</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        placeholder="e.g., Learn a new programming language"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Description</label>
                                    <textarea
                                        className="input-field min-h-[100px]"
                                        placeholder="Describe your goal..."
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Category</label>
                                        <select className="input-field">
                                            <option value="academic">Academic</option>
                                            <option value="career">Career</option>
                                            <option value="fitness">Fitness</option>
                                            <option value="health">Health</option>
                                            <option value="personal">Personal</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Priority</label>
                                        <select className="input-field">
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>
                                            <option value="urgent">Urgent</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Deadline (optional)</label>
                                    <input type="date" className="input-field" />
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <button type="button" className="btn-secondary flex-1" onClick={() => setShowAddGoal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-primary flex-1">
                                        Create Goal
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
