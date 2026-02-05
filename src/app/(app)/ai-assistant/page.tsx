'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Bot,
    User,
    Sparkles,
    Apple,
    Coffee,
    Salad,
    Flame,
    Droplets,
    Moon,
    Dumbbell,
    Heart,
    TrendingUp,
    Lightbulb,
    RefreshCw
} from 'lucide-react';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    nutritionAdvice?: NutritionAdvice;
}

interface NutritionAdvice {
    meals: {
        type: string;
        suggestion: string;
        calories: number;
        icon: string;
    }[];
    hydration: number;
    supplements?: string[];
}

const quickPrompts = [
    { icon: Salad, text: "What should I eat for lunch?", color: "from-green-500 to-emerald-500" },
    { icon: Flame, text: "I want to lose weight healthily", color: "from-orange-500 to-red-500" },
    { icon: Dumbbell, text: "Pre-workout meal suggestions", color: "from-purple-500 to-violet-500" },
    { icon: Moon, text: "Foods to help me sleep better", color: "from-indigo-500 to-blue-500" },
];

const sampleConversation: Message[] = [
    {
        id: '1',
        role: 'assistant',
        content: "Hi! I'm your AI Nutrition Advisor 🥗 I can help you make healthier food choices based on your goals, activity level, and health data. What would you like help with today?",
        timestamp: new Date(Date.now() - 3600000),
    }
];

const generateAIResponse = (userMessage: string): Message => {
    const responses: Record<string, { content: string; advice?: NutritionAdvice }> = {
        lunch: {
            content: "Based on your activity today (6,500 steps so far) and your goal to maintain energy for afternoon classes, I recommend a balanced lunch with lean protein and complex carbs. Here's what I suggest:",
            advice: {
                meals: [
                    { type: "Main", suggestion: "Grilled chicken quinoa bowl with roasted vegetables", calories: 450, icon: "🍗" },
                    { type: "Side", suggestion: "Mixed green salad with olive oil dressing", calories: 120, icon: "🥗" },
                    { type: "Snack", suggestion: "Greek yogurt with berries (for 3pm)", calories: 150, icon: "🫐" },
                ],
                hydration: 500,
                supplements: ["Vitamin D (you've been indoors)", "Omega-3 for focus"]
            }
        },
        weight: {
            content: "I see from your health data that you're looking to lose weight healthily. Based on your current metrics (BMI in healthy range, good activity level), here's a sustainable approach:",
            advice: {
                meals: [
                    { type: "Breakfast", suggestion: "Overnight oats with chia seeds and banana", calories: 350, icon: "🥣" },
                    { type: "Lunch", suggestion: "Large salad with grilled salmon and avocado", calories: 480, icon: "🥑" },
                    { type: "Dinner", suggestion: "Stir-fried tofu with vegetables and brown rice", calories: 420, icon: "🍚" },
                ],
                hydration: 2500,
                supplements: ["Green tea extract", "Fiber supplement"]
            }
        },
        workout: {
            content: "Great that you're planning to work out! Based on your workout type (strength training in 2 hours per your calendar), here's what will fuel you properly:",
            advice: {
                meals: [
                    { type: "Pre-workout (1hr before)", suggestion: "Banana with almond butter + coffee", calories: 220, icon: "🍌" },
                    { type: "Post-workout", suggestion: "Protein shake with oats and berries", calories: 380, icon: "🥤" },
                    { type: "Dinner", suggestion: "Lean steak with sweet potato and broccoli", calories: 550, icon: "🥩" },
                ],
                hydration: 750,
                supplements: ["BCAAs", "Creatine monohydrate"]
            }
        },
        sleep: {
            content: "I noticed from your smartwatch data that your sleep quality has been averaging 72% this week. Here are nutrition tips to improve your rest:",
            advice: {
                meals: [
                    { type: "Evening snack", suggestion: "Chamomile tea with a handful of almonds", calories: 80, icon: "🍵" },
                    { type: "Dinner (3hrs before bed)", suggestion: "Turkey with complex carbs and leafy greens", calories: 450, icon: "🦃" },
                    { type: "Avoid", suggestion: "Caffeine after 2pm, heavy meals after 7pm", calories: 0, icon: "⚠️" },
                ],
                hydration: 200,
                supplements: ["Magnesium glycinate", "L-theanine"]
            }
        }
    };

    const lowerMessage = userMessage.toLowerCase();
    let responseData = responses.lunch; // default

    if (lowerMessage.includes('weight') || lowerMessage.includes('lose')) {
        responseData = responses.weight;
    } else if (lowerMessage.includes('workout') || lowerMessage.includes('exercise') || lowerMessage.includes('pre-workout')) {
        responseData = responses.workout;
    } else if (lowerMessage.includes('sleep') || lowerMessage.includes('rest')) {
        responseData = responses.sleep;
    }

    return {
        id: Date.now().toString(),
        role: 'assistant',
        content: responseData.content,
        timestamp: new Date(),
        nutritionAdvice: responseData.advice
    };
};

export default function AIAssistantPage() {
    const [messages, setMessages] = useState<Message[]>(sampleConversation);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (message?: string) => {
        const messageToSend = message || input;
        if (!messageToSend.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: messageToSend,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response delay
        setTimeout(() => {
            const aiResponse = generateAIResponse(messageToSend);
            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="h-[calc(100vh-120px)] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <motion.div
                        animate={{
                            boxShadow: ['0 0 20px rgba(139, 92, 246, 0.3)', '0 0 40px rgba(139, 92, 246, 0.5)', '0 0 20px rgba(139, 92, 246, 0.3)']
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center"
                    >
                        <Bot className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">AI Nutrition Advisor</h1>
                        <p className="text-white/60 text-sm">Personalized diet recommendations based on your health data</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/20 text-green-400 text-sm">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        Connected to Health Data
                    </span>
                </div>
            </div>

            <div className="flex-1 flex gap-6 overflow-hidden">
                {/* Chat Area */}
                <div className="flex-1 flex flex-col glass-card rounded-2xl overflow-hidden">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                        <AnimatePresence>
                            {messages.map((message, index) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`flex items-start gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                                >
                                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${message.role === 'user'
                                            ? 'bg-gradient-primary'
                                            : 'bg-gradient-to-br from-violet-500 to-purple-600'
                                        }`}>
                                        {message.role === 'user' ? (
                                            <User className="w-4 h-4 text-white" />
                                        ) : (
                                            <Bot className="w-4 h-4 text-white" />
                                        )}
                                    </div>
                                    <div className={`max-w-[80%] ${message.role === 'user' ? 'text-right' : ''}`}>
                                        <div className={`rounded-2xl p-4 ${message.role === 'user'
                                                ? 'bg-gradient-primary text-white'
                                                : 'bg-white/10 text-white'
                                            }`}>
                                            <p className="text-sm leading-relaxed">{message.content}</p>
                                        </div>

                                        {/* Nutrition Advice Card */}
                                        {message.nutritionAdvice && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3 }}
                                                className="mt-4 bg-white/5 rounded-2xl p-4 border border-white/10"
                                            >
                                                <div className="flex items-center gap-2 mb-4">
                                                    <Sparkles className="w-4 h-4 text-amber-400" />
                                                    <span className="text-white font-medium text-sm">Personalized Meal Plan</span>
                                                </div>

                                                <div className="space-y-3">
                                                    {message.nutritionAdvice.meals.map((meal, idx) => (
                                                        <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/5">
                                                            <span className="text-2xl">{meal.icon}</span>
                                                            <div className="flex-1">
                                                                <div className="flex items-center justify-between">
                                                                    <span className="text-white/80 text-xs font-medium">{meal.type}</span>
                                                                    <span className="text-white/50 text-xs">{meal.calories} cal</span>
                                                                </div>
                                                                <p className="text-white text-sm mt-1">{meal.suggestion}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
                                                    <div className="flex items-center gap-2">
                                                        <Droplets className="w-4 h-4 text-blue-400" />
                                                        <span className="text-white/70 text-xs">
                                                            Drink {message.nutritionAdvice.hydration}ml water
                                                        </span>
                                                    </div>
                                                    {message.nutritionAdvice.supplements && (
                                                        <div className="flex items-center gap-2">
                                                            <Heart className="w-4 h-4 text-rose-400" />
                                                            <span className="text-white/70 text-xs">
                                                                {message.nutritionAdvice.supplements.join(', ')}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}

                                        <span className="text-white/40 text-xs mt-2 block">
                                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* Typing Indicator */}
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-3"
                            >
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                                    <Bot className="w-4 h-4 text-white" />
                                </div>
                                <div className="bg-white/10 rounded-2xl px-4 py-3">
                                    <div className="flex items-center gap-1">
                                        <motion.span
                                            animate={{ opacity: [0.4, 1, 0.4] }}
                                            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                                            className="w-2 h-2 rounded-full bg-white/60"
                                        />
                                        <motion.span
                                            animate={{ opacity: [0.4, 1, 0.4] }}
                                            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                                            className="w-2 h-2 rounded-full bg-white/60"
                                        />
                                        <motion.span
                                            animate={{ opacity: [0.4, 1, 0.4] }}
                                            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                                            className="w-2 h-2 rounded-full bg-white/60"
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Prompts */}
                    <div className="px-6 py-3 border-t border-white/10">
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {quickPrompts.map((prompt, index) => (
                                <motion.button
                                    key={index}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleSend(prompt.text)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors whitespace-nowrap"
                                >
                                    <prompt.icon className="w-4 h-4 text-white/70" />
                                    <span className="text-white/70 text-sm">{prompt.text}</span>
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="flex-1 relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder="Ask about nutrition, meals, or health tips..."
                                    className="w-full bg-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 pr-12"
                                />
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleSend()}
                                disabled={!input.trim()}
                                className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send className="w-5 h-5 text-white" />
                            </motion.button>
                        </div>
                    </div>
                </div>

                {/* Sidebar - Health Context */}
                <div className="hidden lg:block w-80 space-y-4">
                    {/* Your Health Profile */}
                    <div className="glass-card rounded-2xl p-5">
                        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                            <Heart className="w-4 h-4 text-rose-400" />
                            Your Health Profile
                        </h3>
                        <div className="space-y-3">
                            {[
                                { label: 'Goal', value: 'Maintain Energy', icon: TrendingUp, color: 'text-green-400' },
                                { label: 'Diet Type', value: 'Balanced', icon: Salad, color: 'text-emerald-400' },
                                { label: 'Activity Level', value: 'Moderate', icon: Flame, color: 'text-orange-400' },
                                { label: 'Sleep Quality', value: '72%', icon: Moon, color: 'text-indigo-400' },
                            ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                                    <div className="flex items-center gap-2">
                                        <item.icon className={`w-4 h-4 ${item.color}`} />
                                        <span className="text-white/70 text-sm">{item.label}</span>
                                    </div>
                                    <span className="text-white text-sm font-medium">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Today's Nutrition */}
                    <div className="glass-card rounded-2xl p-5">
                        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                            <Apple className="w-4 h-4 text-red-400" />
                            Today's Intake
                        </h3>
                        <div className="space-y-4">
                            {[
                                { label: 'Calories', current: 1200, goal: 2000, color: 'bg-orange-500' },
                                { label: 'Protein', current: 45, goal: 80, unit: 'g', color: 'bg-red-500' },
                                { label: 'Water', current: 1.5, goal: 2.5, unit: 'L', color: 'bg-blue-500' },
                            ].map((item, index) => (
                                <div key={index}>
                                    <div className="flex items-center justify-between text-sm mb-1">
                                        <span className="text-white/70">{item.label}</span>
                                        <span className="text-white">
                                            {item.current}{item.unit} / {item.goal}{item.unit}
                                        </span>
                                    </div>
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(item.current / item.goal) * 100}%` }}
                                            transition={{ delay: index * 0.2, duration: 0.8 }}
                                            className={`h-full ${item.color} rounded-full`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* AI Insights */}
                    <div className="glass-card rounded-2xl p-5">
                        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-amber-400" />
                            Quick Insights
                        </h3>
                        <div className="space-y-3">
                            {[
                                "You're 500ml behind on water today",
                                "Consider more protein for your workout goal",
                                "Great job on fiber intake this week!",
                            ].map((insight, index) => (
                                <div key={index} className="flex items-start gap-2 text-sm">
                                    <span className="text-amber-400 mt-1">•</span>
                                    <span className="text-white/70">{insight}</span>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-4 flex items-center justify-center gap-2 text-primary text-sm hover:underline">
                            <RefreshCw className="w-3.5 h-3.5" />
                            Refresh Insights
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
