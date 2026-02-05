'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Heart,
    Activity,
    Moon,
    Droplets,
    Flame,
    Footprints,
    TrendingUp,
    TrendingDown,
    Watch,
    Smartphone,
    RefreshCw,
    ChevronRight,
    Apple,
    Zap,
    Brain,
    Check
} from 'lucide-react';
import { sampleHealthData, sampleHealthIntegrations } from '@/lib/mockData';

export default function HealthPage() {
    const healthData = sampleHealthData;
    const [integrations, setIntegrations] = useState(sampleHealthIntegrations);

    const toggleIntegration = (id: string) => {
        setIntegrations(integrations.map(int =>
            int.id === id ? { ...int, connected: !int.connected, lastSynced: int.connected ? undefined : new Date() } : int
        ));
    };

    const healthMetrics = [
        {
            icon: Footprints,
            label: 'Steps',
            value: healthData.steps.toLocaleString(),
            goal: healthData.stepsGoal.toLocaleString(),
            progress: (healthData.steps / healthData.stepsGoal) * 100,
            color: 'from-blue-500 to-cyan-500',
            bgColor: 'bg-blue-500/20',
            trend: '+12%',
            trendUp: true,
        },
        {
            icon: Heart,
            label: 'Heart Rate',
            value: `${healthData.heartRate} BPM`,
            goal: '60-100',
            progress: 100,
            color: 'from-red-500 to-pink-500',
            bgColor: 'bg-red-500/20',
            status: 'Normal',
        },
        {
            icon: Moon,
            label: 'Sleep',
            value: `${healthData.sleepHours}h`,
            goal: '8h',
            progress: (healthData.sleepHours / 8) * 100,
            color: 'from-purple-500 to-indigo-500',
            bgColor: 'bg-purple-500/20',
            quality: healthData.sleepQuality,
        },
        {
            icon: Flame,
            label: 'Calories',
            value: healthData.calories.toString(),
            goal: healthData.caloriesGoal.toString(),
            progress: (healthData.calories / healthData.caloriesGoal) * 100,
            color: 'from-orange-500 to-red-500',
            bgColor: 'bg-orange-500/20',
            trend: '-5%',
            trendUp: false,
        },
        {
            icon: Droplets,
            label: 'Hydration',
            value: `${(healthData.waterIntake / 1000).toFixed(1)}L`,
            goal: `${(healthData.waterGoal / 1000).toFixed(1)}L`,
            progress: (healthData.waterIntake / healthData.waterGoal) * 100,
            color: 'from-cyan-500 to-blue-500',
            bgColor: 'bg-cyan-500/20',
        },
        {
            icon: Brain,
            label: 'Stress Level',
            value: healthData.stressLevel.charAt(0).toUpperCase() + healthData.stressLevel.slice(1),
            goal: 'Low',
            progress: healthData.stressLevel === 'low' ? 100 : healthData.stressLevel === 'moderate' ? 60 : 30,
            color: healthData.stressLevel === 'low' ? 'from-green-500 to-emerald-500' : healthData.stressLevel === 'moderate' ? 'from-yellow-500 to-orange-500' : 'from-red-500 to-pink-500',
            bgColor: healthData.stressLevel === 'low' ? 'bg-green-500/20' : healthData.stressLevel === 'moderate' ? 'bg-yellow-500/20' : 'bg-red-500/20',
        },
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
                <div>
                    <h1 className="font-display text-3xl md:text-4xl font-bold flex items-center gap-3">
                        <Heart className="w-8 h-8 text-pink-500" />
                        Health Dashboard
                    </h1>
                    <p className="text-[var(--text-secondary)] mt-1">
                        Track your wellness metrics and connect your health apps
                    </p>
                </div>
                <button className="btn-secondary flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Sync Now
                </button>
            </motion.div>

            {/* Health Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {healthMetrics.map((metric, index) => (
                    <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="glass-card p-6"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-xl ${metric.bgColor}`}>
                                <metric.icon className="w-6 h-6" />
                            </div>
                            {'trend' in metric && (
                                <div className={`flex items-center gap-1 text-sm ${metric.trendUp ? 'text-green-400' : 'text-red-400'}`}>
                                    {metric.trendUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                    {metric.trend}
                                </div>
                            )}
                            {'status' in metric && (
                                <span className="text-sm text-green-400">{metric.status}</span>
                            )}
                            {'quality' in metric && (
                                <span className={`text-sm ${metric.quality === 'excellent' ? 'text-green-400' :
                                        metric.quality === 'good' ? 'text-blue-400' :
                                            metric.quality === 'fair' ? 'text-yellow-400' :
                                                'text-red-400'
                                    }`}>
                                    {metric.quality?.charAt(0).toUpperCase() + metric.quality?.slice(1)}
                                </span>
                            )}
                        </div>

                        <div className="mb-4">
                            <h3 className="text-sm text-[var(--text-tertiary)] mb-1">{metric.label}</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-display font-bold">{metric.value}</span>
                                <span className="text-sm text-[var(--text-tertiary)]">/ {metric.goal}</span>
                            </div>
                        </div>

                        <div className="relative h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(metric.progress, 100)}%` }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                                className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${metric.color}`}
                            />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Integrations Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card p-6"
            >
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/20 flex items-center justify-center">
                            <Watch className="w-5 h-5 text-[var(--primary-light)]" />
                        </div>
                        <div>
                            <h2 className="font-display text-xl font-semibold">Connected Devices</h2>
                            <p className="text-sm text-[var(--text-tertiary)]">
                                {integrations.filter(i => i.connected).length} of {integrations.length} connected
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {integrations.map((integration, index) => (
                        <motion.div
                            key={integration.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 + index * 0.05 }}
                            onClick={() => toggleIntegration(integration.id)}
                            className={`p-5 rounded-xl border cursor-pointer transition-all hover:scale-[1.02] ${integration.connected
                                    ? 'bg-[var(--primary)]/10 border-[var(--primary)]/30'
                                    : 'bg-[var(--bg-glass)] border-[var(--border)] hover:border-[var(--primary)]'
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <div className="text-4xl">{integration.icon}</div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-[var(--text-primary)]">{integration.displayName}</h3>
                                    {integration.connected && integration.lastSynced ? (
                                        <p className="text-xs text-[var(--text-tertiary)]">
                                            Last synced: {new Date(integration.lastSynced).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                                        </p>
                                    ) : (
                                        <p className="text-xs text-[var(--text-tertiary)]">Tap to connect</p>
                                    )}
                                </div>
                                {integration.connected ? (
                                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                                        <Check className="w-5 h-5 text-white" />
                                    </div>
                                ) : (
                                    <ChevronRight className="w-5 h-5 text-[var(--text-tertiary)]" />
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Weekly Activity Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-card p-6"
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                        <Activity className="w-5 h-5 text-green-400" />
                    </div>
                    <h2 className="font-display text-xl font-semibold">Weekly Activity</h2>
                </div>

                <div className="flex items-end justify-between gap-2 h-48">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                        const heights = [65, 45, 80, 55, 90, 40, 30];
                        return (
                            <div key={day} className="flex-1 flex flex-col items-center gap-2">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${heights[index]}%` }}
                                    transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                                    className="w-full bg-gradient-to-t from-[var(--primary)] to-[var(--primary-light)] rounded-t-lg relative group"
                                >
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-[var(--bg-tertiary)] rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        {Math.round(heights[index] * 100)} steps
                                    </div>
                                </motion.div>
                                <span className="text-xs text-[var(--text-tertiary)]">{day}</span>
                            </div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Health Insights */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass-card p-6"
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-yellow-400" />
                    </div>
                    <h2 className="font-display text-xl font-semibold">Health Insights</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    {[
                        {
                            title: 'Great sleep consistency!',
                            description: 'You\'ve maintained 7+ hours of sleep for 5 days in a row. Keep it up!',
                            type: 'positive',
                        },
                        {
                            title: 'Hydration reminder',
                            description: 'You\'re 900ml behind your water goal. Try to drink more water this evening.',
                            type: 'warning',
                        },
                        {
                            title: 'Step goal streak',
                            description: 'You\'ve hit your step goal 3 days this week. One more to match last week!',
                            type: 'info',
                        },
                        {
                            title: 'Energy optimization',
                            description: 'Based on your sleep, you\'ll have peak energy from 9-11 AM. Schedule focus tasks then.',
                            type: 'tip',
                        },
                    ].map((insight, index) => (
                        <div
                            key={index}
                            className={`p-4 rounded-xl border ${insight.type === 'positive' ? 'bg-green-500/10 border-green-500/30' :
                                    insight.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30' :
                                        insight.type === 'info' ? 'bg-blue-500/10 border-blue-500/30' :
                                            'bg-purple-500/10 border-purple-500/30'
                                }`}
                        >
                            <h4 className="font-semibold mb-1">{insight.title}</h4>
                            <p className="text-sm text-[var(--text-secondary)]">{insight.description}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
