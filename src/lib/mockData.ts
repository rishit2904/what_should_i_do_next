import {
    Goal,
    Task,
    HealthData,
    HealthIntegration,
    CalendarEvent,
    TimetableSlot,
    DashboardStats,
    NextActionRecommendation,
} from '@/types';

// Sample Goals
export const sampleGoals: Goal[] = [
    {
        id: 'goal-1',
        title: 'Ace Midterm Exams',
        description: 'Prepare thoroughly for upcoming midterm examinations',
        category: 'academic',
        priority: 'urgent',
        deadline: new Date('2026-02-20'),
        progress: 45,
        tasks: [
            {
                id: 'task-1-1',
                title: 'Review Chapter 5-8 notes',
                completed: true,
                estimatedMinutes: 90,
                energyRequired: 'high',
                goalId: 'goal-1',
            },
            {
                id: 'task-1-2',
                title: 'Complete practice problems set A',
                completed: false,
                estimatedMinutes: 60,
                energyRequired: 'medium',
                goalId: 'goal-1',
            },
            {
                id: 'task-1-3',
                title: 'Watch supplementary lecture videos',
                completed: false,
                estimatedMinutes: 45,
                energyRequired: 'low',
                goalId: 'goal-1',
            },
        ],
        createdAt: new Date('2026-02-01'),
        updatedAt: new Date('2026-02-05'),
    },
    {
        id: 'goal-2',
        title: 'Build a Side Project',
        description: 'Create a portfolio-worthy web application',
        category: 'career',
        priority: 'high',
        progress: 30,
        tasks: [
            {
                id: 'task-2-1',
                title: 'Design wireframes in Figma',
                completed: true,
                estimatedMinutes: 120,
                energyRequired: 'high',
                goalId: 'goal-2',
            },
            {
                id: 'task-2-2',
                title: 'Set up Next.js project',
                completed: true,
                estimatedMinutes: 30,
                energyRequired: 'medium',
                goalId: 'goal-2',
            },
            {
                id: 'task-2-3',
                title: 'Implement authentication',
                completed: false,
                estimatedMinutes: 90,
                energyRequired: 'high',
                goalId: 'goal-2',
            },
        ],
        createdAt: new Date('2026-01-15'),
        updatedAt: new Date('2026-02-04'),
    },
    {
        id: 'goal-3',
        title: 'Run a 5K',
        description: 'Train to complete a 5K run without stopping',
        category: 'fitness',
        priority: 'medium',
        progress: 60,
        tasks: [
            {
                id: 'task-3-1',
                title: '30-minute morning jog',
                completed: false,
                estimatedMinutes: 30,
                energyRequired: 'high',
                goalId: 'goal-3',
            },
            {
                id: 'task-3-2',
                title: 'Stretching routine',
                completed: true,
                estimatedMinutes: 15,
                energyRequired: 'low',
                goalId: 'goal-3',
            },
        ],
        createdAt: new Date('2026-01-01'),
        updatedAt: new Date('2026-02-05'),
    },
    {
        id: 'goal-4',
        title: 'Improve Sleep Quality',
        description: 'Establish a consistent sleep schedule',
        category: 'health',
        priority: 'medium',
        progress: 40,
        tasks: [
            {
                id: 'task-4-1',
                title: 'No screens 1 hour before bed',
                completed: false,
                estimatedMinutes: 60,
                energyRequired: 'low',
                goalId: 'goal-4',
            },
            {
                id: 'task-4-2',
                title: 'Evening meditation (10 min)',
                completed: false,
                estimatedMinutes: 10,
                energyRequired: 'low',
                goalId: 'goal-4',
            },
        ],
        createdAt: new Date('2026-01-20'),
        updatedAt: new Date('2026-02-03'),
    },
];

// Sample Health Data
export const sampleHealthData: HealthData = {
    steps: 6847,
    stepsGoal: 10000,
    heartRate: 72,
    sleepHours: 7.2,
    sleepQuality: 'good',
    calories: 1850,
    caloriesGoal: 2200,
    waterIntake: 1600,
    waterGoal: 2500,
    stressLevel: 'moderate',
    lastSynced: new Date(),
};

// Sample Health Integrations
export const sampleHealthIntegrations: HealthIntegration[] = [
    {
        id: 'int-1',
        name: 'apple_health',
        displayName: 'Apple Health',
        connected: true,
        lastSynced: new Date(),
        icon: '🍎',
    },
    {
        id: 'int-2',
        name: 'google_fit',
        displayName: 'Google Fit',
        connected: false,
        icon: '🏃',
    },
    {
        id: 'int-3',
        name: 'fitbit',
        displayName: 'Fitbit',
        connected: false,
        icon: '⌚',
    },
    {
        id: 'int-4',
        name: 'samsung_health',
        displayName: 'Samsung Health',
        connected: false,
        icon: '📱',
    },
    {
        id: 'int-5',
        name: 'garmin',
        displayName: 'Garmin',
        connected: false,
        icon: '🏔️',
    },
];

// Sample Calendar Events
export const sampleCalendarEvents: CalendarEvent[] = [
    {
        id: 'event-1',
        title: 'Data Structures Lecture',
        startTime: new Date('2026-02-06T09:00:00'),
        endTime: new Date('2026-02-06T10:30:00'),
        type: 'class',
        color: '#8b5cf6',
        location: 'Room 301, CS Building',
        recurring: true,
    },
    {
        id: 'event-2',
        title: 'Study Group Meeting',
        startTime: new Date('2026-02-06T14:00:00'),
        endTime: new Date('2026-02-06T15:30:00'),
        type: 'meeting',
        color: '#10b981',
        location: 'Library Study Room 5',
    },
    {
        id: 'event-3',
        title: 'Algorithm Assignment Due',
        startTime: new Date('2026-02-07T23:59:00'),
        endTime: new Date('2026-02-07T23:59:00'),
        type: 'deadline',
        color: '#ef4444',
    },
    {
        id: 'event-4',
        title: 'Gym Session',
        startTime: new Date('2026-02-06T17:00:00'),
        endTime: new Date('2026-02-06T18:00:00'),
        type: 'personal',
        color: '#f59e0b',
        location: 'Campus Gym',
    },
    {
        id: 'event-5',
        title: 'Linear Algebra Tutorial',
        startTime: new Date('2026-02-06T11:00:00'),
        endTime: new Date('2026-02-06T12:00:00'),
        type: 'class',
        color: '#8b5cf6',
        location: 'Room 205, Math Building',
        recurring: true,
    },
];

// Sample Timetable
export const sampleTimetable: TimetableSlot[] = [
    {
        id: 'slot-1',
        day: 'monday',
        startTime: '09:00',
        endTime: '10:30',
        subject: 'Data Structures',
        location: 'Room 301',
        professor: 'Dr. Smith',
        color: '#8b5cf6',
    },
    {
        id: 'slot-2',
        day: 'monday',
        startTime: '11:00',
        endTime: '12:00',
        subject: 'Linear Algebra',
        location: 'Room 205',
        professor: 'Prof. Johnson',
        color: '#10b981',
    },
    {
        id: 'slot-3',
        day: 'tuesday',
        startTime: '10:00',
        endTime: '11:30',
        subject: 'Database Systems',
        location: 'Room 102',
        professor: 'Dr. Williams',
        color: '#f59e0b',
    },
    {
        id: 'slot-4',
        day: 'wednesday',
        startTime: '09:00',
        endTime: '10:30',
        subject: 'Data Structures',
        location: 'Room 301',
        professor: 'Dr. Smith',
        color: '#8b5cf6',
    },
    {
        id: 'slot-5',
        day: 'wednesday',
        startTime: '14:00',
        endTime: '15:30',
        subject: 'Software Engineering',
        location: 'Room 401',
        professor: 'Prof. Davis',
        color: '#ef4444',
    },
    {
        id: 'slot-6',
        day: 'thursday',
        startTime: '10:00',
        endTime: '11:30',
        subject: 'Database Systems',
        location: 'Lab 3',
        professor: 'Dr. Williams',
        color: '#f59e0b',
    },
    {
        id: 'slot-7',
        day: 'friday',
        startTime: '09:00',
        endTime: '10:30',
        subject: 'Computer Networks',
        location: 'Room 302',
        professor: 'Dr. Brown',
        color: '#3b82f6',
    },
];

// Sample Dashboard Stats
export const sampleDashboardStats: DashboardStats = {
    tasksCompleted: 12,
    tasksTotal: 18,
    goalsProgress: 44,
    currentStreak: 5,
    productivityScore: 78,
    topCategory: 'academic',
};

// Sample Next Action Recommendation
export const sampleNextAction: NextActionRecommendation = {
    id: 'rec-1',
    task: {
        id: 'task-1-2',
        title: 'Complete practice problems set A',
        completed: false,
        estimatedMinutes: 60,
        energyRequired: 'medium',
        goalId: 'goal-1',
    },
    goal: sampleGoals[0],
    reasoning: 'Your midterm is in 15 days. Based on your current energy level and 2 hours until your next class, this is the best time to tackle practice problems.',
    score: 95,
    estimatedDuration: '1 hour',
    suggestedTime: 'now',
    energyMatch: 'perfect',
};

// Get dynamic greeting based on time of day
export function getTimeBasedGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
}

// Get current energy level suggestion based on time
export function getSuggestedEnergyLevel(): 'low' | 'medium' | 'high' {
    const hour = new Date().getHours();
    if (hour >= 9 && hour <= 11) return 'high';
    if (hour >= 14 && hour <= 16) return 'medium';
    if (hour >= 19 && hour <= 21) return 'low';
    return 'medium';
}
