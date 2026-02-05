'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Calendar,
    Plus,
    ChevronLeft,
    ChevronRight,
    Clock,
    MapPin,
    RefreshCw,
    Link2,
    Upload,
    GraduationCap,
    Check
} from 'lucide-react';
import { sampleCalendarEvents, sampleTimetable } from '@/lib/mockData';

const calendarIntegrations = [
    { id: 'google', name: 'Google Calendar', icon: '📅', connected: true },
    { id: 'apple', name: 'Apple Calendar', icon: '🍎', connected: false },
    { id: 'outlook', name: 'Outlook', icon: '📧', connected: false },
];

const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

export default function CalendarPage() {
    const [activeTab, setActiveTab] = useState<'calendar' | 'timetable'>('calendar');
    const events = sampleCalendarEvents;
    const timetable = sampleTimetable;

    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());

    const getDaysInMonth = (month: number, year: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (month: number, year: number) => {
        const day = new Date(year, month, 1).getDay();
        return day === 0 ? 6 : day - 1; // Adjust for Monday start
    };

    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    const navigateMonth = (direction: number) => {
        if (direction === -1 && currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else if (direction === 1 && currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + direction);
        }
    };

    const getTimetableSlot = (day: string, time: string) => {
        return timetable.find(slot =>
            slot.day === day.toLowerCase() && slot.startTime === time
        );
    };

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
                        <Calendar className="w-8 h-8 text-blue-500" />
                        Calendar
                    </h1>
                    <p className="text-[var(--text-secondary)] mt-1">
                        Manage your schedule and college timetable
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="btn-secondary flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Sync
                    </button>
                    <button className="btn-primary flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Add Event
                    </button>
                </div>
            </motion.div>

            {/* Tab Switcher */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex gap-2 p-1 bg-[var(--bg-glass)] rounded-xl w-fit"
            >
                <button
                    onClick={() => setActiveTab('calendar')}
                    className={`px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'calendar'
                            ? 'bg-[var(--primary)] text-white'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                >
                    <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Calendar
                    </span>
                </button>
                <button
                    onClick={() => setActiveTab('timetable')}
                    className={`px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'timetable'
                            ? 'bg-[var(--primary)] text-white'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                >
                    <span className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        College Timetable
                    </span>
                </button>
            </motion.div>

            {activeTab === 'calendar' ? (
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Calendar View */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2 glass-card p-6"
                    >
                        {/* Month Navigation */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-display text-xl font-semibold">
                                {monthNames[currentMonth]} {currentYear}
                            </h2>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => navigateMonth(-1)}
                                    className="p-2 hover:bg-[var(--bg-glass)] rounded-lg transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => {
                                        setCurrentMonth(today.getMonth());
                                        setCurrentYear(today.getFullYear());
                                    }}
                                    className="px-3 py-1 text-sm hover:bg-[var(--bg-glass)] rounded-lg transition-colors"
                                >
                                    Today
                                </button>
                                <button
                                    onClick={() => navigateMonth(1)}
                                    className="p-2 hover:bg-[var(--bg-glass)] rounded-lg transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Day Headers */}
                        <div className="grid grid-cols-7 gap-1 mb-2">
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                                <div key={day} className="text-center text-sm text-[var(--text-tertiary)] py-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1">
                            {/* Empty cells for days before first day of month */}
                            {Array.from({ length: firstDay }).map((_, index) => (
                                <div key={`empty-${index}`} className="aspect-square p-1" />
                            ))}

                            {/* Days of the month */}
                            {Array.from({ length: daysInMonth }).map((_, index) => {
                                const day = index + 1;
                                const isToday = day === today.getDate() &&
                                    currentMonth === today.getMonth() &&
                                    currentYear === today.getFullYear();
                                const hasEvents = events.some(e => {
                                    const eventDate = new Date(e.startTime);
                                    return eventDate.getDate() === day &&
                                        eventDate.getMonth() === currentMonth &&
                                        eventDate.getFullYear() === currentYear;
                                });

                                return (
                                    <div
                                        key={day}
                                        className={`aspect-square p-1 rounded-lg cursor-pointer transition-colors ${isToday ? 'bg-[var(--primary)] text-white' : 'hover:bg-[var(--bg-glass)]'
                                            }`}
                                    >
                                        <div className="flex flex-col items-center justify-center h-full">
                                            <span className={`text-sm ${isToday ? 'font-semibold' : ''}`}>{day}</span>
                                            {hasEvents && !isToday && (
                                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] mt-1" />
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Today's Events */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card p-6"
                    >
                        <h3 className="font-display text-lg font-semibold mb-4">Today&apos;s Schedule</h3>
                        <div className="space-y-3">
                            {events.map((event) => (
                                <div
                                    key={event.id}
                                    className="p-4 rounded-xl bg-[var(--bg-glass)] border-l-4 hover:bg-[var(--bg-glass-hover)] transition-colors"
                                    style={{ borderLeftColor: event.color }}
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h4 className="font-medium text-[var(--text-primary)]">{event.title}</h4>
                                            <div className="flex items-center gap-2 mt-2 text-sm text-[var(--text-tertiary)]">
                                                <Clock className="w-4 h-4" />
                                                {new Date(event.startTime).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                                                {' - '}
                                                {new Date(event.endTime).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                                            </div>
                                            {event.location && (
                                                <div className="flex items-center gap-2 mt-1 text-sm text-[var(--text-tertiary)]">
                                                    <MapPin className="w-4 h-4" />
                                                    {event.location}
                                                </div>
                                            )}
                                        </div>
                                        <span className={`text-xs px-2 py-1 rounded-full ${event.type === 'class' ? 'bg-purple-500/20 text-purple-400' :
                                                event.type === 'meeting' ? 'bg-green-500/20 text-green-400' :
                                                    event.type === 'deadline' ? 'bg-red-500/20 text-red-400' :
                                                        'bg-yellow-500/20 text-yellow-400'
                                            }`}>
                                            {event.type}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            ) : (
                /* Timetable View */
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6"
                >
                    {/* Import Options */}
                    <div className="glass-card p-6">
                        <h3 className="font-display text-lg font-semibold mb-4">Import Your Timetable</h3>
                        <div className="grid md:grid-cols-3 gap-4">
                            <button className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors flex items-center gap-3">
                                <Upload className="w-5 h-5 text-[var(--primary-light)]" />
                                <div className="text-left">
                                    <div className="font-medium">Upload iCal</div>
                                    <div className="text-xs text-[var(--text-tertiary)]">.ics file</div>
                                </div>
                            </button>
                            <button className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors flex items-center gap-3">
                                <Upload className="w-5 h-5 text-[var(--primary-light)]" />
                                <div className="text-left">
                                    <div className="font-medium">Upload CSV</div>
                                    <div className="text-xs text-[var(--text-tertiary)]">Spreadsheet format</div>
                                </div>
                            </button>
                            <button className="p-4 rounded-xl bg-[var(--bg-glass)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors flex items-center gap-3">
                                <Link2 className="w-5 h-5 text-[var(--primary-light)]" />
                                <div className="text-left">
                                    <div className="font-medium">Link URL</div>
                                    <div className="text-xs text-[var(--text-tertiary)]">University portal</div>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Timetable Grid */}
                    <div className="glass-card p-6 overflow-x-auto">
                        <h3 className="font-display text-lg font-semibold mb-4">Weekly Timetable</h3>
                        <div className="min-w-[800px]">
                            {/* Header Row */}
                            <div className="grid grid-cols-7 gap-2 mb-2">
                                <div className="text-sm text-[var(--text-tertiary)] text-center py-2">Time</div>
                                {daysOfWeek.map((day) => (
                                    <div key={day} className="text-sm font-medium text-center py-2">
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* Time Slots */}
                            {timeSlots.map((time) => (
                                <div key={time} className="grid grid-cols-7 gap-2 mb-2">
                                    <div className="text-sm text-[var(--text-tertiary)] text-center py-4">
                                        {time}
                                    </div>
                                    {daysOfWeek.map((day) => {
                                        const slot = getTimetableSlot(day, time);
                                        if (slot) {
                                            return (
                                                <div
                                                    key={`${day}-${time}`}
                                                    className="p-3 rounded-lg text-sm cursor-pointer hover:scale-105 transition-transform"
                                                    style={{ backgroundColor: `${slot.color}20`, borderLeft: `3px solid ${slot.color}` }}
                                                >
                                                    <div className="font-medium text-[var(--text-primary)]">{slot.subject}</div>
                                                    <div className="text-xs text-[var(--text-tertiary)] mt-1">{slot.location}</div>
                                                </div>
                                            );
                                        }
                                        return (
                                            <div
                                                key={`${day}-${time}`}
                                                className="p-3 rounded-lg bg-[var(--bg-glass)] border border-dashed border-[var(--border)] min-h-[60px] hover:border-[var(--primary)] transition-colors cursor-pointer"
                                            />
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Connected Calendars */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card p-6"
            >
                <h3 className="font-display text-lg font-semibold mb-4">Connected Calendars</h3>
                <div className="grid md:grid-cols-3 gap-4">
                    {calendarIntegrations.map((cal) => (
                        <div
                            key={cal.id}
                            className={`p-4 rounded-xl border cursor-pointer transition-all hover:scale-[1.02] ${cal.connected
                                    ? 'bg-[var(--primary)]/10 border-[var(--primary)]/30'
                                    : 'bg-[var(--bg-glass)] border-[var(--border)] hover:border-[var(--primary)]'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">{cal.icon}</span>
                                <div className="flex-1">
                                    <div className="font-medium">{cal.name}</div>
                                    <div className="text-xs text-[var(--text-tertiary)]">
                                        {cal.connected ? 'Connected' : 'Tap to connect'}
                                    </div>
                                </div>
                                {cal.connected && (
                                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                                        <Check className="w-4 h-4 text-white" />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
