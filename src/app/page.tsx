'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Zap,
  Target,
  Heart,
  Calendar,
  MessageCircle,
  ChevronRight,
  Sparkles,
  Clock,
  Brain,
  ArrowRight
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'One Clear Action',
    description: 'No more decision fatigue. Get one personalized next step based on your goals and energy.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Heart,
    title: 'Health Integration',
    description: 'Connect Apple Health, Google Fit, or Fitbit. Your wellness data informs smarter recommendations.',
    color: 'from-pink-500 to-rose-600',
  },
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'Sync your calendar and college timetable. We find the perfect time slots for your tasks.',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Brain,
    title: 'AI Nutrition Advisor',
    description: 'Get personalized meal suggestions based on your activity, goals, and energy levels.',
    color: 'from-emerald-500 to-teal-600',
  },
];

const stats = [
  { value: '10K+', label: 'Active Users' },
  { value: '2M+', label: 'Tasks Completed' },
  { value: '95%', label: 'Satisfaction Rate' },
  { value: '4.9', label: 'App Rating' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-glass)] border border-[var(--border)] mb-8"
          >
            <Sparkles className="w-4 h-4 text-[var(--primary-light)]" />
            <span className="text-sm text-[var(--text-secondary)]">AI-Powered Productivity</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-[var(--text-primary)]">What Should</span>
            <br />
            <span className="text-gradient">I Do Next?</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10"
          >
            Most people are stuck, not lazy. Stop overthinking. Start doing.
            <span className="block mt-2 text-[var(--text-primary)]">
              Get one clear action based on your goals, time, and energy.
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/dashboard" className="btn-primary flex items-center gap-2 text-lg px-8 py-4">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#features" className="btn-secondary flex items-center gap-2 text-lg px-8 py-4">
              See How It Works
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-gradient">{stat.value}</div>
                <div className="text-sm text-[var(--text-tertiary)] mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-[var(--text-tertiary)] flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-[var(--text-tertiary)]"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to
              <span className="text-gradient"> Stay Focused</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
              Built for college students and busy professionals who want to stop overthinking and start achieving.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8 hover-lift"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-3 text-[var(--text-primary)]">
                  {feature.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-4 bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              How It <span className="text-gradient">Works</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
              Three simple steps to unlock your productivity potential
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Set Your Goals',
                description: 'Add your academic, health, career, and personal goals. Break them into actionable tasks.',
                icon: Target,
              },
              {
                step: '02',
                title: 'Connect Your Life',
                description: 'Sync your calendar, health apps, and college timetable. We understand your context.',
                icon: Clock,
              },
              {
                step: '03',
                title: 'Get Your Next Action',
                description: 'Receive one personalized recommendation. No overwhelm, just clarity.',
                icon: Zap,
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="glass-card p-8 text-center h-full">
                  <div className="text-6xl font-display font-bold text-[var(--primary)] opacity-20 mb-4">
                    {item.step}
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-[var(--bg-glass)] border border-[var(--border)] flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-7 h-7 text-[var(--primary-light)]" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-8">
                    <ChevronRight className="w-8 h-8 text-[var(--text-tertiary)]" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* College Students Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Built for <span className="text-gradient">College Students</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg mb-8">
                Juggling classes, assignments, social life, and self-care is hard. We get it.
                That&apos;s why we built features specifically for you.
              </p>
              <ul className="space-y-4">
                {[
                  'Sync your college timetable in seconds',
                  'Track assignment deadlines automatically',
                  'Balance study time with breaks',
                  'Monitor your health during exam season',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[var(--success)] flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[var(--text-primary)]">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="glass-card p-6">
                <div className="text-sm text-[var(--text-tertiary)] mb-4">Your Week at a Glance</div>
                <div className="grid grid-cols-5 gap-2 text-center text-xs mb-4">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
                    <div key={day} className="text-[var(--text-tertiary)]">{day}</div>
                  ))}
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { time: '9AM', occupied: [true, false, true, false, true] },
                    { time: '11AM', occupied: [false, true, false, true, false] },
                    { time: '2PM', occupied: [true, true, true, false, false] },
                    { time: '4PM', occupied: [false, false, true, true, true] },
                  ].map((row) => (
                    row.occupied.map((isOccupied, colIndex) => (
                      <div
                        key={`${row.time}-${colIndex}`}
                        className={`h-10 rounded-lg ${isOccupied ? 'bg-[var(--primary)]/30 border border-[var(--primary)]/50' : 'bg-[var(--bg-glass)]'}`}
                      />
                    ))
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center glass-card p-12 md:p-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10" />
          <div className="relative z-10">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ready to Stop <span className="text-gradient">Overthinking?</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of students and professionals who&apos;ve transformed their productivity.
              Your next action is waiting.
            </p>
            <Link href="/dashboard" className="btn-primary inline-flex items-center gap-2 text-lg px-10 py-5">
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-lg">NextAction</span>
          </div>
          <div className="flex items-center gap-6 text-[var(--text-tertiary)] text-sm">
            <Link href="#" className="hover:text-[var(--text-primary)] transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-[var(--text-primary)] transition-colors">Terms</Link>
            <Link href="#" className="hover:text-[var(--text-primary)] transition-colors">Contact</Link>
          </div>
          <div className="text-[var(--text-tertiary)] text-sm">
            © 2026 NextAction. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
