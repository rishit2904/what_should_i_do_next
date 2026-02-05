'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MessageCircle,
    Send,
    Sparkles,
    Apple,
    Salad,
    Moon,
    Flame,
    Droplets,
    Zap,
    ChevronRight,
    RefreshCw,
    Utensils,
    Coffee,
    Sun
} from 'lucide-react';
import { sampleHealthData } from '@/lib/mockData';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

const quickPrompts = [
    { icon: Utensils, text: 'What should I eat for lunch?' },
    { icon: Zap, text: 'How can I boost my energy?' },
    { icon: Moon, text: 'Help me sleep better' },
    { icon: Flame, text: 'Suggest a healthy snack' },
];

const mealSuggestions = [
    {
        type: 'breakfast',
        icon: Coffee,
        timeRange: '6AM - 10AM',
        suggestion: 'Greek Yogurt Parfait',
        description: 'Greek yogurt with berries, granola, and a drizzle of honey',
        calories: 320,
        nutrients: ['Protein', 'Fiber', 'Antioxidants'],
        reason: 'Based on your sleep quality (good) and energy needs for the morning',
    },
    {
        type: 'lunch',
        icon: Sun,
        timeRange: '11AM - 2PM',
        suggestion: 'Mediterranean Bowl',
        description: 'Quinoa with grilled chicken, hummus, veggies, and feta',
        calories: 520,
        nutrients: ['Lean Protein', 'Complex Carbs', 'Healthy Fats'],
        reason: 'Your step count is at 68% - you need sustained energy',
    },
    {
        type: 'dinner',
        icon: Moon,
        timeRange: '6PM - 9PM',
        suggestion: 'Salmon with Roasted Vegetables',
        description: 'Baked salmon with sweet potato and broccoli',
        calories: 480,
        nutrients: ['Omega-3', 'Vitamins', 'Fiber'],
        reason: 'Light dinner to support your sleep goals',
    },
];

export default function AssistantPage() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: "Hi! I'm your AI Nutrition Advisor 🥗 I can help you make healthier food choices based on your activity, goals, and energy levels. How can I help you today?",
            timestamp: new Date(),
        },
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const healthData = sampleHealthData;

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const generateAIResponse = (userMessage: string): string => {
        const lowerMessage = userMessage.toLowerCase();

        if (lowerMessage.includes('lunch') || lowerMessage.includes('eat')) {
            return `Based on your activity today (${healthData.steps.toLocaleString()} steps) and current energy levels, I'd recommend a **Mediterranean Bowl** 🥗

**What's in it:**
- Quinoa base
- Grilled chicken breast
- Hummus & tzatziki
- Cherry tomatoes & cucumbers
- Feta cheese

**Why this works for you:**
- Your step count is at ${Math.round((healthData.steps / healthData.stepsGoal) * 100)}% - you need sustained energy
- Lean protein will help muscle recovery
- Complex carbs for afternoon focus
- Only ~520 calories

Would you like me to suggest alternatives or give you the full recipe? 👨‍🍳`;
        }

        if (lowerMessage.includes('energy') || lowerMessage.includes('tired')) {
            return `I notice your stress level is ${healthData.stressLevel} and you've had ${healthData.sleepHours} hours of sleep. Here are some energy-boosting tips:

**Quick Energy Boosters:**
1. 🥜 Handful of almonds (healthy fats + protein)
2. 🍌 Banana with peanut butter
3. 💧 Drink water - you're at ${Math.round((healthData.waterIntake / healthData.waterGoal) * 100)}% of your hydration goal
4. 🚶 Take a 10-minute walk

**Avoid:**
- Sugary snacks (energy crash later)
- Heavy meals (makes you drowsy)

Your energy typically peaks 2-3 hours after waking. Schedule important tasks then! Want me to create a personalized energy plan for your day?`;
        }

        if (lowerMessage.includes('sleep') || lowerMessage.includes('night')) {
            return `Your recent sleep has been ${healthData.sleepQuality} with ${healthData.sleepHours} hours. Here's how to optimize tonight:

**Evening Meal Suggestions (eat 2-3 hours before bed):**
- 🍗 Light protein (turkey, fish)
- 🥦 Non-starchy vegetables
- 🍵 Chamomile tea

**Foods to Avoid:**
- ❌ Caffeine after 2 PM
- ❌ Heavy, spicy foods
- ❌ Alcohol (disrupts REM sleep)

**Sleep-Promoting Foods:**
- 🍒 Tart cherries (natural melatonin)
- 🥛 Warm milk with honey
- 🥜 Walnuts (omega-3 & serotonin)

Based on your patterns, aim for bed by 11 PM for optimal recovery. Want me to set a reminder?`;
        }

        if (lowerMessage.includes('snack')) {
            return `Here are healthy snack options based on your goals:

**High Energy Snacks (100-200 cal):**
1. 🍎 Apple with almond butter
2. 🥕 Carrots with hummus
3. 🧀 String cheese + grapes
4. 🥜 Trail mix (handful)

**Post-Workout Snacks:**
1. 🍌 Banana + protein shake
2. 🥚 Hard-boiled eggs

**Low-Calorie Options:**
1. 🥒 Cucumber slices with tzatziki
2. 🍿 Air-popped popcorn
3. 🫐 Mixed berries

You've consumed ${healthData.calories} of your ${healthData.caloriesGoal} calorie goal. You have room for a ~${healthData.caloriesGoal - healthData.calories - 400} calorie snack before dinner!`;
        }

        return `Great question! Based on your current health metrics:

**Your Status:**
- 🏃 Steps: ${healthData.steps.toLocaleString()}/${healthData.stepsGoal.toLocaleString()}
- 😴 Sleep: ${healthData.sleepHours}h (${healthData.sleepQuality})
- 💧 Hydration: ${Math.round((healthData.waterIntake / healthData.waterGoal) * 100)}%
- 🔥 Calories: ${healthData.calories}/${healthData.caloriesGoal}

I can help you with:
- 🍽️ Personalized meal suggestions
- ⚡ Energy optimization tips
- 😴 Sleep-improving foods
- 🏋️ Pre/post workout nutrition

What would you like to know more about?`;
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI response delay
        setTimeout(() => {
            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: generateAIResponse(inputValue),
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const handleQuickPrompt = (text: string) => {
        setInputValue(text);
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Chat Area */}
                <div className="lg:col-span-2 flex flex-col h-[calc(100vh-160px)] lg:h-[calc(100vh-120px)]">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-4 mb-6"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center">
                            <Sparkles className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h1 className="font-display text-2xl md:text-3xl font-bold">AI Nutrition Advisor</h1>
                            <p className="text-[var(--text-secondary)]">Personalized health & nutrition guidance</p>
                        </div>
                    </motion.div>

                    {/* Chat Messages */}
                    <div className="flex-1 glass-card p-4 overflow-y-auto mb-4">
                        <div className="space-y-4">
                            <AnimatePresence>
                                {messages.map((message) => (
                                    <motion.div
                                        key={message.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div
                                            className={`chat-message ${message.role}`}
                                            style={{ whiteSpace: 'pre-wrap' }}
                                        >
                                            {message.content.split('**').map((part, index) =>
                                                index % 2 === 0 ? part : <strong key={index}>{part}</strong>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {isTyping && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex justify-start"
                                >
                                    <div className="chat-message assistant flex items-center gap-2">
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 bg-[var(--text-tertiary)] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-2 h-2 bg-[var(--text-tertiary)] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-2 h-2 bg-[var(--text-tertiary)] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                    </div>

                    {/* Quick Prompts */}
                    <div className="flex flex-wrap gap-2 mb-3">
                        {quickPrompts.map((prompt, index) => (
                            <button
                                key={index}
                                onClick={() => handleQuickPrompt(prompt.text)}
                                className="flex items-center gap-2 px-3 py-2 rounded-full bg-[var(--bg-glass)] border border-[var(--border)] text-sm hover:bg-[var(--bg-glass-hover)] hover:border-[var(--primary)] transition-colors"
                            >
                                <prompt.icon className="w-4 h-4 text-[var(--primary-light)]" />
                                {prompt.text}
                            </button>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask about nutrition, meals, or health tips..."
                            className="input-field flex-1"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!inputValue.trim()}
                            className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Sidebar - Meal Suggestions */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6"
                >
                    {/* Today's Suggestions */}
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-display text-lg font-semibold">Today&apos;s Meals</h3>
                            <button className="p-2 hover:bg-[var(--bg-glass)] rounded-lg">
                                <RefreshCw className="w-4 h-4 text-[var(--text-tertiary)]" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {mealSuggestions.map((meal) => (
                                <div
                                    key={meal.type}
                                    className="p-4 rounded-xl bg-[var(--bg-glass)] hover:bg-[var(--bg-glass-hover)] transition-colors cursor-pointer group"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/20 flex items-center justify-center">
                                            <meal.icon className="w-5 h-5 text-[var(--primary-light)]" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-[var(--text-tertiary)] uppercase">{meal.type}</span>
                                                <span className="text-xs text-[var(--text-tertiary)]">{meal.timeRange}</span>
                                            </div>
                                            <h4 className="font-semibold mt-1">{meal.suggestion}</h4>
                                            <p className="text-sm text-[var(--text-secondary)] mt-1">{meal.description}</p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400">
                                                    {meal.calories} cal
                                                </span>
                                                {meal.nutrients.slice(0, 2).map((nutrient) => (
                                                    <span key={nutrient} className="text-xs px-2 py-0.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-tertiary)]">
                                                        {nutrient}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center justify-between">
                                        <span className="text-xs text-[var(--text-tertiary)]">{meal.reason}</span>
                                        <ChevronRight className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[var(--primary)] transition-colors" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Nutrition Summary */}
                    <div className="glass-card p-6">
                        <h3 className="font-display text-lg font-semibold mb-4">Today&apos;s Nutrition</h3>

                        <div className="space-y-4">
                            {[
                                { label: 'Calories', current: healthData.calories, goal: healthData.caloriesGoal, color: 'from-orange-500 to-red-500' },
                                { label: 'Water', current: healthData.waterIntake, goal: healthData.waterGoal, unit: 'ml', color: 'from-cyan-500 to-blue-500' },
                            ].map((item) => (
                                <div key={item.label}>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-[var(--text-secondary)]">{item.label}</span>
                                        <span>{item.current}{item.unit || ''} / {item.goal}{item.unit || ''}</span>
                                    </div>
                                    <div className="h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${Math.min((item.current / item.goal) * 100, 100)}%` }}
                                            transition={{ duration: 1 }}
                                            className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30">
                            <div className="flex items-center gap-2 text-green-400 mb-2">
                                <Zap className="w-4 h-4" />
                                <span className="font-medium">Tip of the Day</span>
                            </div>
                            <p className="text-sm text-[var(--text-secondary)]">
                                You&apos;re {healthData.waterGoal - healthData.waterIntake}ml behind on hydration. Try drinking a glass of water with your next meal!
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
