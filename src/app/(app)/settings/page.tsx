'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    User,
    Bell,
    Shield,
    Palette,
    Link2,
    Smartphone,
    Moon,
    Sun,
    Globe,
    Clock,
    GraduationCap,
    Heart,
    Calendar,
    Save,
    Check,
    ChevronRight
} from 'lucide-react';

interface SettingToggle {
    id: string;
    label: string;
    description: string;
    enabled: boolean;
}

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile');
    const [darkMode, setDarkMode] = useState(true);
    const [notifications, setNotifications] = useState<SettingToggle[]>([
        { id: 'next-action', label: 'Next Action Reminders', description: 'Get notified when it\'s time for your next recommended action', enabled: true },
        { id: 'goals', label: 'Goal Progress', description: 'Daily updates on your goal progress', enabled: true },
        { id: 'health', label: 'Health Insights', description: 'Weekly health and wellness summaries', enabled: false },
        { id: 'calendar', label: 'Calendar Events', description: 'Reminders for upcoming events', enabled: true },
    ]);

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'integrations', label: 'Integrations', icon: Link2 },
        { id: 'appearance', label: 'Appearance', icon: Palette },
        { id: 'privacy', label: 'Privacy', icon: Shield },
    ];

    const integrations = [
        { name: 'Apple Health', icon: '🍎', connected: true, lastSync: '5 mins ago' },
        { name: 'Google Fit', icon: '💪', connected: false, lastSync: null },
        { name: 'Fitbit', icon: '⌚', connected: true, lastSync: '1 hour ago' },
        { name: 'Google Calendar', icon: '📅', connected: true, lastSync: '2 mins ago' },
        { name: 'Apple Calendar', icon: '📆', connected: false, lastSync: null },
        { name: 'College Portal', icon: '🎓', connected: true, lastSync: '1 day ago' },
    ];

    const toggleNotification = (id: string) => {
        setNotifications(prev =>
            prev.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n)
        );
    };

    return (
        <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white">Settings</h1>
                <p className="text-white/60 mt-1">Manage your account and preferences</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Sidebar Navigation */}
                <div className="lg:w-64 flex-shrink-0">
                    <nav className="glass-card rounded-2xl p-2 space-y-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === tab.id
                                        ? 'bg-gradient-primary text-white'
                                        : 'text-white/70 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                <tab.icon className="w-5 h-5" />
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content Area */}
                <div className="flex-1">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card rounded-2xl p-6"
                    >
                        {/* Profile Tab */}
                        {activeTab === 'profile' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-semibold text-white">Profile Settings</h2>

                                {/* Avatar */}
                                <div className="flex items-center gap-4">
                                    <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center text-3xl">
                                        👤
                                    </div>
                                    <div>
                                        <button className="btn-primary text-sm">Change Photo</button>
                                        <p className="text-white/50 text-xs mt-2">JPG, PNG or GIF. Max 2MB</p>
                                    </div>
                                </div>

                                {/* Form Fields */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-white/70 text-sm block mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            defaultValue="Alex Johnson"
                                            className="w-full bg-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-white/70 text-sm block mb-2">Email</label>
                                        <input
                                            type="email"
                                            defaultValue="alex@university.edu"
                                            className="w-full bg-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-white/70 text-sm block mb-2">University</label>
                                        <input
                                            type="text"
                                            defaultValue="State University"
                                            className="w-full bg-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-white/70 text-sm block mb-2">Major</label>
                                        <input
                                            type="text"
                                            defaultValue="Computer Science"
                                            className="w-full bg-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button className="btn-primary flex items-center gap-2">
                                        <Save className="w-4 h-4" />
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Notifications Tab */}
                        {activeTab === 'notifications' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-semibold text-white">Notification Preferences</h2>

                                <div className="space-y-4">
                                    {notifications.map((notification) => (
                                        <div
                                            key={notification.id}
                                            className="flex items-center justify-between p-4 rounded-xl bg-white/5"
                                        >
                                            <div>
                                                <h3 className="text-white font-medium">{notification.label}</h3>
                                                <p className="text-white/50 text-sm">{notification.description}</p>
                                            </div>
                                            <button
                                                onClick={() => toggleNotification(notification.id)}
                                                className={`w-12 h-6 rounded-full transition-colors ${notification.enabled ? 'bg-primary' : 'bg-white/20'
                                                    }`}
                                            >
                                                <motion.div
                                                    animate={{ x: notification.enabled ? 24 : 2 }}
                                                    className="w-5 h-5 rounded-full bg-white shadow"
                                                />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-4 rounded-xl bg-primary/10 border border-primary/30">
                                    <div className="flex items-center gap-3">
                                        <Smartphone className="w-5 h-5 text-primary" />
                                        <div>
                                            <h3 className="text-white font-medium">Push Notifications</h3>
                                            <p className="text-white/60 text-sm">Enable push notifications on your devices</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Integrations Tab */}
                        {activeTab === 'integrations' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-semibold text-white">Connected Services</h2>

                                <div className="grid gap-4">
                                    {integrations.map((integration) => (
                                        <div
                                            key={integration.name}
                                            className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                                        >
                                            <div className="flex items-center gap-4">
                                                <span className="text-2xl">{integration.icon}</span>
                                                <div>
                                                    <h3 className="text-white font-medium">{integration.name}</h3>
                                                    {integration.connected ? (
                                                        <p className="text-green-400 text-sm flex items-center gap-1">
                                                            <Check className="w-3 h-3" />
                                                            Connected · Last sync {integration.lastSync}
                                                        </p>
                                                    ) : (
                                                        <p className="text-white/50 text-sm">Not connected</p>
                                                    )}
                                                </div>
                                            </div>
                                            <button
                                                className={`px-4 py-2 rounded-xl text-sm transition-colors ${integration.connected
                                                        ? 'bg-white/10 text-white hover:bg-red-500/20 hover:text-red-400'
                                                        : 'bg-primary text-white hover:bg-primary/80'
                                                    }`}
                                            >
                                                {integration.connected ? 'Disconnect' : 'Connect'}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Appearance Tab */}
                        {activeTab === 'appearance' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-semibold text-white">Appearance Settings</h2>

                                {/* Theme */}
                                <div>
                                    <h3 className="text-white/70 text-sm mb-3">Theme</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button
                                            onClick={() => setDarkMode(true)}
                                            className={`p-4 rounded-xl border-2 transition-all ${darkMode ? 'border-primary bg-primary/10' : 'border-white/10 bg-white/5'
                                                }`}
                                        >
                                            <Moon className="w-6 h-6 text-white mx-auto mb-2" />
                                            <span className="text-white text-sm">Dark Mode</span>
                                        </button>
                                        <button
                                            onClick={() => setDarkMode(false)}
                                            className={`p-4 rounded-xl border-2 transition-all ${!darkMode ? 'border-primary bg-primary/10' : 'border-white/10 bg-white/5'
                                                }`}
                                        >
                                            <Sun className="w-6 h-6 text-white mx-auto mb-2" />
                                            <span className="text-white text-sm">Light Mode</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Language */}
                                <div>
                                    <h3 className="text-white/70 text-sm mb-3">Language</h3>
                                    <select className="w-full bg-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50">
                                        <option value="en">English</option>
                                        <option value="es">Español</option>
                                        <option value="fr">Français</option>
                                        <option value="de">Deutsch</option>
                                    </select>
                                </div>

                                {/* Timezone */}
                                <div>
                                    <h3 className="text-white/70 text-sm mb-3">Timezone</h3>
                                    <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                                        <Clock className="w-5 h-5 text-white/60" />
                                        <div className="flex-1">
                                            <span className="text-white">Asia/Kolkata (IST)</span>
                                            <p className="text-white/50 text-sm">Auto-detected from your device</p>
                                        </div>
                                        <button className="text-primary text-sm hover:underline">Change</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Privacy Tab */}
                        {activeTab === 'privacy' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-semibold text-white">Privacy & Security</h2>

                                <div className="space-y-4">
                                    {[
                                        { label: 'Data Collection', description: 'Allow app to collect usage data to improve recommendations', enabled: true },
                                        { label: 'Health Data Sharing', description: 'Share anonymized health data for research', enabled: false },
                                        { label: 'Location Services', description: 'Use location for context-aware suggestions', enabled: true },
                                    ].map((setting, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-4 rounded-xl bg-white/5"
                                        >
                                            <div>
                                                <h3 className="text-white font-medium">{setting.label}</h3>
                                                <p className="text-white/50 text-sm">{setting.description}</p>
                                            </div>
                                            <button
                                                className={`w-12 h-6 rounded-full transition-colors ${setting.enabled ? 'bg-primary' : 'bg-white/20'
                                                    }`}
                                            >
                                                <motion.div
                                                    initial={false}
                                                    animate={{ x: setting.enabled ? 24 : 2 }}
                                                    className="w-5 h-5 rounded-full bg-white shadow"
                                                />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-4 space-y-3">
                                    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                                        <span className="text-white">Export My Data</span>
                                        <ChevronRight className="w-5 h-5 text-white/50" />
                                    </button>
                                    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-red-500/10 hover:bg-red-500/20 transition-colors text-red-400">
                                        <span>Delete Account</span>
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
