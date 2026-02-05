'use client';

import { motion } from 'framer-motion';
import {
    Zap,
    Clock,
    Target,
    Flame,
    Heart,
    Calendar,
    ChevronRight,
    TrendingUp,
    CheckCircle2,
    Play
} from 'lucide-react';
import {
    sampleGoals,
    sampleHealthData,
    sampleCalendarEvents,
    sampleDashboardStats,
    sampleNextAction,
    getTimeBasedGreeting,
} from '@/lib/mockData';

export default function DashboardPage() {
    const greeting = getTimeBasedGreeting();
    const stats = sampleDashboardStats;
    const nextAction = sampleNextAction;
    const healthData = sampleHealthData;
    const upcomingEvents = sampleCalendarEvents.slice(0, 3);
    const goals = sampleGoals.slice(0, 3);

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
                <div>
                    <h1 className="font-display text-3xl md:text-4xl font-bold text-[var(--text-primary)]">
                        {greeting}, Rishit 👋
                    </h1>
                    <p className="text-[var(--text-secondary)] mt-1">
                        You&apos;ve completed {stats.tasksCompleted} tasks this week. Keep it up!
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-glass)] border border-[var(--border)]">
                        <Flame className="w-5 h-5 text-orange-500" />
                        <span className="font-semibold">{stats.currentStreak} day streak</span>
                    </div>
                </div>
            </motion.div>

            {/* Main Next Action Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="next-action-card p-6 md:p-8"
            >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Left side - Action details */}
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center animate-pulse-glow">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-sm text-[var(--primary-light)] font-medium">Your Next Action</p>
                                <div className="flex items-center gap-2">
                                    <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/20 text-green-400">
                                        {nextAction.energyMatch} energy match
                                    </span>
                                    <span className="px-2 py-0.5 text-xs rounded-full bg-[var(--bg-glass)] text-[var(--text-secondary)]">
                                        {nextAction.suggestedTime}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <h2 className="font-display text-2xl md:text-3xl font-bold mb-3 text-[var(--text-primary)]">
                            {nextAction.task.title}
                        </h2>

                        <p className="text-[var(--text-secondary)] mb-4">
                            {nextAction.reasoning}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                                <Clock className="w-4 h-4" />
                                <span className="text-sm">{nextAction.estimatedDuration}</span>
                            </div>
                            <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                                <Target className="w-4 h-4" />
                                <span className="text-sm">{nextAction.goal.title}</span>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button className="btn-primary flex items-center gap-2">
                                <Play className="w-4 h-4" />
                                Start Now
                            </button>
                            <button className="btn-secondary flex items-center gap-2">
                                Skip for Now
                            </button>
                        </div>
                    </div>

                    {/* Right side - Progress ring */}
                    <div className="flex flex-col items-center justify-center">
                        <div className="relative w-32 h-32">
                            <svg className="progress-ring w-full h-full" viewBox="0 0 100 100">
                                <circle
                                    className="stroke-[var(--bg-tertiary)]"
                                    strokeWidth="8"
                                    fill="none"
                                    r="42"
                                    cx="50"
                                    cy="50"
                                />
                                <circle
                                    className="progress-ring__circle stroke-[var(--primary)]"
                                    strokeWidth="8"
                                    fill="none"
                                    r="42"
                                    cx="50"
                                    cy="50"
                                    strokeLinecap="round"
                                    strokeDasharray={`${2 * Math.PI * 42}`}
                                    strokeDashoffset={`${2 * Math.PI * 42 * (1 - stats.goalsProgress / 100)}`}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-display font-bold">{stats.goalsProgress}%</span>
                                <span className="text-xs text-[var(--text-tertiary)]">Weekly Goal</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { icon: CheckCircle2, label: 'Tasks Done', value: `${stats.tasksCompleted}/${stats.tasksTotal}`, color: 'text-green-400' },
                    { icon: Target, label: 'Goals Progress', value: `${stats.goalsProgress}%`, color: 'text-purple-400' },
                    { icon: TrendingUp, label: 'Productivity', value: `${stats.productivityScore}`, color: 'text-blue-400' },
                    { icon: Flame, label: 'Current Streak', value: `${stats.currentStreak} days`, color: 'text-orange-400' },
                ].map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.05 }}
                        className="stat-card"
                    >
                        <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
                        <div className="text-2xl font-display font-bold">{stat.value}</div>
                        <div className="text-sm text-[var(--text-tertiary)]">{stat.label}</div>
                    </motion.div>
                ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Health Overview */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card p-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center">
                                <Heart className="w-5 h-5 text-pink-400" />
                            </div>
                            <h3 className="font-display text-xl font-semibold">Health Overview</h3>
                        </div>
                        <a href="/health" className="text-sm text-[var(--primary-light)] hover:underline flex items-center gap-1">
                            View all <ChevronRight className="w-4 h-4" />
                        </a>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Steps', value: healthData.steps.toLocaleString(), goal: healthData.stepsGoal.toLocaleString(), progress: (healthData.steps / healthData.stepsGoal) * 100, color: 'bg-blue-500' },
                            { label: 'Sleep', value: `${healthData.sleepHours}h`, goal: '8h', progress: (healthData.sleepHours / 8) * 100, color: 'bg-purple-500' },
                            { label: 'Calories', value: healthData.calories.toString(), goal: healthData.caloriesGoal.toString(), progress: (healthData.calories / healthData.caloriesGoal) * 100, color: 'bg-orange-500' },
                            { label: 'Water', value: `${(healthData.waterIntake / 1000).toFixed(1)}L`, goal: `${(healthData.waterGoal / 1000).toFixed(1)}L`, progress: (healthData.waterIntake / healthData.waterGoal) * 100, color: 'bg-cyan-500' },
                        ].map((metric) => (
                            <div key={metric.label} className="p-3 bg-[var(--bg-glass)] rounded-xl">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-sm text-[var(--text-tertiary)]">{metric.label}</span>
                                    <span className="text-xs text-[var(--text-tertiary)]">/{metric.goal}</span>
                                </div>
                                <div className="text-xl font-semibold mb-2">{metric.value}</div>
                                <div className="progress-bar">
                                    <div className={`progress-bar__fill ${metric.color}`} style={{ width: `${Math.min(metric.progress, 100)}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Upcoming Events */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card p-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-blue-400" />
                            </div>
                            <h3 className="font-display text-xl font-semibold">Upcoming</h3>
                        </div>
                        <a href="/calendar" className="text-sm text-[var(--primary-light)] hover:underline flex items-center gap-1">
                            View all <ChevronRight className="w-4 h-4" />
                        </a>
                    </div>

                    <div className="space-y-3">
                        {upcomingEvents.map((event) => (
                            <div
                                key={event.id}
                                className="calendar-event"
                                style={{ borderLeftColor: event.color }}
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="font-medium text-[var(--text-primary)]">{event.title}</div>
                                        <div className="text-sm text-[var(--text-tertiary)]">
                                            {event.location || 'No location'}
                                        </div>
                                    </div>
                                    <div className="text-sm text-[var(--text-secondary)]">
                                        {new Date(event.startTime).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Goals Progress */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass-card p-6"
            >
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                            <Target className="w-5 h-5 text-purple-400" />
                        </div>
                        <h3 className="font-display text-xl font-semibold">Active Goals</h3>
                    </div>
                    <a href="/goals" className="text-sm text-[var(--primary-light)] hover:underline flex items-center gap-1">
                        View all <ChevronRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                    {goals.map((goal) => (
                        <div key={goal.id} className="p-4 bg-[var(--bg-glass)] rounded-xl hover:bg-[var(--bg-glass-hover)] transition-colors cursor-pointer">
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${goal.priority === 'urgent' ? 'bg-red-500/20 text-red-400' :
                                            goal.priority === 'high' ? 'bg-orange-500/20 text-orange-400' :
                                                goal.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                    'bg-gray-500/20 text-gray-400'
                                        }`}>
                                        {goal.priority}
                                    </span>
                                </div>
                                <span className="text-[var(--text-tertiary)] text-sm">{goal.progress}%</span>
                            </div>
                            <h4 className="font-semibold text-[var(--text-primary)] mb-2">{goal.title}</h4>
                            <p className="text-sm text-[var(--text-tertiary)] mb-3 line-clamp-2">{goal.description}</p>
                            <div className="progress-bar">
                                <div className="progress-bar__fill" style={{ width: `${goal.progress}%` }} />
                            </div>
                            <div className="flex items-center justify-between mt-3 text-xs text-[var(--text-tertiary)]">
                                <span>{goal.tasks.filter(t => t.completed).length}/{goal.tasks.length} tasks</span>
                                {goal.deadline && (
                                    <span>Due {new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
