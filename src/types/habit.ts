export type HabitType = 'toggle' | 'counter' | 'time' | 'numeric';

export type Habit = {
  id: string;
  name: string;
  type: HabitType;
  startDate: string; // ISO Date
  logs: Record<string, string | number>; // Date -> Value
  targetPerWeek: number;
  color: string;
};

export type ProjectionStats = {
  currentStreak: number;
  totalCompleted: number;
  completionRate: number; // 0-1
  projectedYearEnd: {
    ifCurrentRate: number;
    ifPerfect: number;
    ifEightyPercent: number;
  };
};
