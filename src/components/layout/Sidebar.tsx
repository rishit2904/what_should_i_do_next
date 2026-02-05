'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    Zap,
    Target,
    Heart,
    Calendar,
    MessageCircle,
    Settings,
    Home,
    Menu,
    X
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/goals', label: 'Goals', icon: Target },
    { href: '/health', label: 'Health', icon: Heart },
    { href: '/calendar', label: 'Calendar', icon: Calendar },
    { href: '/assistant', label: 'AI Assistant', icon: MessageCircle },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex fixed left-4 top-4 bottom-4 w-64 flex-col bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border)] shadow-sm z-50">
                {/* Logo */}
                <div className="p-6">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--primary-light)] flex items-center justify-center shadow-sm">
                            <Zap className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="font-display font-bold text-lg text-[var(--text-primary)]">NextAction</h1>
                            <p className="text-xs text-[var(--text-secondary)]">Your next step</p>
                        </div>
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`nav-item ${isActive ? 'active' : ''}`}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`} />
                                <span>{item.label}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="absolute left-0 w-1 h-8 rounded-r-full bg-[var(--primary-dark)]"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Settings */}
                <div className="p-4">
                    <Link href="/settings" className="nav-item">
                        <Settings className="w-5 h-5" />
                        <span>Settings</span>
                    </Link>
                </div>
            </aside>

            {/* Mobile Header */}
            <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[var(--bg-glass)] backdrop-blur-xl border-b border-[var(--border)] z-50 flex items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[var(--primary)] flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-display font-bold text-[var(--text-primary)]">NextAction</span>
                </Link>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[var(--bg-glass-hover)] text-[var(--text-primary)]"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </header>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="lg:hidden fixed inset-0 bg-black/20 z-40 pt-16 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                >
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        className="absolute right-0 top-16 bottom-0 w-64 bg-[var(--bg-secondary)] p-4 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <nav className="space-y-2">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                const Icon = item.icon;

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className={`nav-item ${isActive ? 'active' : ''}`}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </motion.div>
                </motion.div>
            )}

            {/* Mobile Bottom Navigation - Simplified */}
            <nav className="mobile-nav lg:hidden flex justify-around items-center">
                {navItems.slice(0, 5).map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${isActive ? 'text-[var(--primary-dark)]' : 'text-[var(--text-tertiary)]'
                                }`}
                        >
                            <Icon className="w-6 h-6" />
                        </Link>
                    );
                })}
            </nav>
        </>
    );
}
