import { Habit } from '@/types/habit';
import { calculateStreak } from '@/app/lib/analytics';

interface HabitCardProps {
    habit: Habit;
    onUpdate: (id: string, date: string, value: string | number) => void;
}

export default function HabitCard({ habit, onUpdate }: HabitCardProps) {
    const today = new Date().toISOString().split('T')[0];
    const currentValue = habit.logs[today];
    const streak = calculateStreak(habit.logs);

    // Helper to get total steps for the week (last 7 days) if numeric
    const getWeeklySum = () => {
        let sum = 0;
        const now = new Date();
        for (let i = 0; i < 7; i++) {
            const d = new Date(now);
            d.setDate(d.getDate() - i);
            const ds = d.toISOString().split('T')[0];
            const val = habit.logs[ds];
            if (typeof val === 'number') sum += val;
            // If stored as string (sometimes generic inputs do that), parse it
            else if (typeof val === 'string' && !isNaN(Number(val))) sum += Number(val);
        }
        return sum;
    };

    const renderInput = () => {
        switch (habit.type) {
            case 'counter':
                return (
                    <div className="flex bg-white/5 rounded-lg p-1">
                        {[0, 1, 2].map((val) => (
                            <button
                                key={val}
                                onClick={() => onUpdate(habit.id, today, val)}
                                className={`px-3 py-1 rounded-md text-sm font-bold transition-all ${currentValue === val
                                        ? 'bg-purple-600 text-white shadow-lg'
                                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {val}
                            </button>
                        ))}
                    </div>
                );
            case 'time':
                return (
                    <input
                        type="time"
                        value={currentValue ? String(currentValue) : ''}
                        onChange={(e) => onUpdate(habit.id, today, e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-white text-sm focus:outline-none focus:border-purple-500 w-full"
                    />
                );
            case 'numeric':
                return (
                    <div className="flex items-center gap-2 w-full">
                        <input
                            type="number"
                            placeholder="Steps"
                            value={currentValue ?? ''}
                            onChange={(e) => onUpdate(habit.id, today, Number(e.target.value))}
                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-white text-sm focus:outline-none focus:border-purple-500 w-full"
                        />
                        <span className="text-xs text-gray-500">steps</span>
                    </div>
                );
            case 'toggle':
            default:
                // Default toggle behavior
                const isDone = !!currentValue;
                return (
                    <button
                        onClick={() => onUpdate(habit.id, today, isDone ? '' : 1)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isDone
                                ? 'bg-purple-600 shadow-[0_0_15px_rgba(147,51,234,0.6)] scale-110'
                                : 'bg-white/10 hover:bg-white/20'
                            }`}
                    >
                        {isDone && (
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </button>
                );
        }
    };

    return (
        <div className="glass p-5 flex flex-col justify-between h-40 transition-all hover:bg-slate-800/50 group relative">
            <div>
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg truncate pr-2" style={{ color: habit.color }}>{habit.name}</h3>
                    {habit.type === 'counter' && <span className="text-[10px] uppercase bg-white/5 px-2 py-0.5 rounded text-gray-400">Count</span>}
                    {habit.type === 'time' && <span className="text-[10px] uppercase bg-white/5 px-2 py-0.5 rounded text-gray-400">Time</span>}
                </div>

                {/* Dynamic Secondary Info */}
                <p className="text-gray-400 text-sm mt-1">
                    {habit.type === 'numeric'
                        ? `Weekly: ${getWeeklySum().toLocaleString()}`
                        : `Target: ${habit.targetPerWeek}/week`
                    }
                </p>
            </div>

            <div className="flex items-end justify-between mt-4">
                <div className="flex items-center gap-2">
                    {!['time'].includes(habit.type) && (
                        <>
                            <span className="text-2xl">🔥</span>
                            <span className="text-xl font-bold">{streak}</span>
                        </>
                    )}
                </div>

                <div className="flex justify-end">
                    {renderInput()}
                </div>
            </div>
        </div>
    );
}
