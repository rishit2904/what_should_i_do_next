// Goal Types
export interface Goal {
    id: string;
    title: string;
    description: string;
    category: 'health' | 'academic' | 'career' | 'personal' | 'fitness' | 'social';
    priority: 'low' | 'medium' | 'high' | 'urgent';
    deadline?: Date;
    progress: number; // 0-100
    tasks: Task[];
    createdAt: Date;
    updatedAt: Date;
}

export interface Task {
    id: string;
    title: string;
    completed: boolean;
    estimatedMinutes: number;
    energyRequired: 'low' | 'medium' | 'high';
    deadline?: Date;
    goalId: string;
}

// Health Types
export interface HealthData {
    steps: number;
    stepsGoal: number;
    heartRate: number;
    sleepHours: number;
    sleepQuality: 'poor' | 'fair' | 'good' | 'excellent';
    calories: number;
    caloriesGoal: number;
    waterIntake: number; // in ml
    waterGoal: number;
    stressLevel: 'low' | 'moderate' | 'high';
    lastSynced: Date;
}

export interface HealthIntegration {
    id: string;
    name: 'apple_health' | 'google_fit' | 'fitbit' | 'samsung_health' | 'garmin';
    displayName: string;
    connected: boolean;
    lastSynced?: Date;
    icon: string;
}

// Calendar Types
export interface CalendarEvent {
    id: string;
    title: string;
    description?: string;
    startTime: Date;
    endTime: Date;
    type: 'class' | 'meeting' | 'assignment' | 'personal' | 'deadline';
    color: string;
    recurring?: boolean;
    location?: string;
}

export interface TimetableSlot {
    id: string;
    day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday';
    startTime: string; // "09:00"
    endTime: string;   // "10:00"
    subject: string;
    location?: string;
    professor?: string;
    color: string;
}

// AI Assistant Types
export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    isTyping?: boolean;
}

export interface NutritionAdvice {
    mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
    suggestion: string;
    calories: number;
    benefits: string[];
    basedOn: {
        activityLevel: string;
        healthGoal: string;
        currentEnergy: string;
    };
}

// Recommendation Types
export interface NextActionRecommendation {
    id: string;
    task: Task;
    goal: Goal;
    reasoning: string;
    score: number;
    estimatedDuration: string;
    suggestedTime: 'now' | 'later_today' | 'tomorrow';
    energyMatch: 'perfect' | 'good' | 'okay';
}

export interface UserContext {
    currentTime: Date;
    availableMinutes: number;
    energyLevel: 'low' | 'medium' | 'high';
    upcomingEvents: CalendarEvent[];
    recentCompletions: string[];
    streak: number;
}

// Stats Types
export interface DashboardStats {
    tasksCompleted: number;
    tasksTotal: number;
    goalsProgress: number;
    currentStreak: number;
    productivityScore: number;
    topCategory: string;
}
