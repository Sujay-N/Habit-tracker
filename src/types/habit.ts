export type HabitType = 'toggle' | 'counter' | 'time' | 'numeric';

export interface Habit {
  id: string;
  name: string;
  type: HabitType;
  startDate: string;
  logs: Record<string, string | number>;
  targetPerWeek: number;
  dailyTarget?: number; // target value for 100% daily progress
  unit?: string;        // e.g. 'steps', 'cycles', 'pages'
  options?: string[];   // [NEW] Custom labels for counter/select (e.g. ['No', 'Partial', 'Yes'])
  color: string;
  userId?: string;
}

export interface ProjectionStats {
  currentStreak: number;
  totalCompleted: number;
  completionRate: number;
  projectedYearEnd: {
    ifCurrentRate: number;
    ifPerfect: number;
    ifEightyPercent: number;
  };
}
