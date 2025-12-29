import { Habit, ProjectionStats } from '@/types/habit';

export const getDaysInYear = (year: number) => {
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return isLeap ? 366 : 365;
};

export const getDayOfYear = (date: Date) => {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
};

export const isSameDay = (d1: Date, d2: Date) => {
    return d1.toISOString().split('T')[0] === d2.toISOString().split('T')[0];
};

export const calculateStreak = (logs: Record<string, string | number>): number => {
    const dates = Object.keys(logs).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    if (dates.length === 0) return 0;

    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // If no entry today or yesterday, streak is 0
    if (dates[0] !== today && dates[0] !== yesterday) return 0;

    let current = new Date();

    // If today is not done, start checking from yesterday
    if (!logs[today]) {
        current.setDate(current.getDate() - 1);
    }

    let count = 0;
    while (logs[current.toISOString().split('T')[0]] !== undefined) {
        count++;
        current.setDate(current.getDate() - 1);
    }

    return count;
};

export const calculateProjections = (habit: Habit): ProjectionStats => {
    const today = new Date();
    const endOfYear = new Date(today.getFullYear(), 11, 31);
    const msPerDay = 1000 * 60 * 60 * 24;
    const daysRemaining = Math.max(0, Math.ceil((endOfYear.getTime() - today.getTime()) / msPerDay));

    // For 'counter' or 'numeric', do we count sum or just active days?
    // Current request implies consistency, so let's stick to "days active" for now.
    const totalActiveDays = Object.keys(habit.logs).length;

    const start = new Date(habit.startDate);
    const daysSinceStart = Math.max(1, Math.floor((today.getTime() - start.getTime()) / msPerDay));

    const currentRate = totalActiveDays / daysSinceStart;

    return {
        currentStreak: calculateStreak(habit.logs),
        totalCompleted: totalActiveDays,
        completionRate: currentRate,
        projectedYearEnd: {
            ifCurrentRate: Math.round(totalActiveDays + (daysRemaining * currentRate)),
            ifPerfect: totalActiveDays + daysRemaining,
            ifEightyPercent: totalActiveDays + Math.round(daysRemaining * 0.8)
        }
    };
};

export const generateHeatmapData = (habits: Habit[]) => {
    const data: Record<string, number> = {};
    habits.forEach(h => {
        Object.keys(h.logs).forEach(date => {
            data[date] = (data[date] || 0) + 1;
        });
    });
    return data;
};
