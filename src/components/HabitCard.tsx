import { Habit } from '@/types/habit';
import { calculateStreak } from '@/app/lib/analytics';
import CircularProgress from './CircularProgress';

interface HabitCardProps {
    habit: Habit;
    onUpdate: (id: string, date: string, value: string | number) => void;
}

export default function HabitCard({ habit, onUpdate }: HabitCardProps) {
    // Use local date for "today" to respect user's timezone (e.g. IST)
    const today = new Date().toLocaleDateString('en-CA');
    const currentValue = habit.logs[today];
    const streak = calculateStreak(habit.logs);

    const getProgress = () => {
        switch (habit.type) {
            case 'toggle': return currentValue ? 100 : 0;
            case 'counter': return (Number(currentValue || 0) / 2) * 100;
            case 'numeric':
                const target = habit.dailyTarget || 10000;
                return Math.min((Number(currentValue || 0) / target) * 100, 100);
            case 'time': return currentValue ? 100 : 0;
            default: return 0;
        }
    };

    const getStats = (period: 'week' | 'month') => {
        const now = new Date();
        const todayStr = now.toLocaleDateString('en-CA');
        let daysToCount = 0;

        if (period === 'week') {
            // Calculate days since Monday (0 if today is Monday)
            const day = now.getDay(); // 0 is Sunday
            // shift so Monday is 0, Sunday is 6
            const daysSinceMonday = (day + 6) % 7;
            daysToCount = daysSinceMonday + 1; // Include today
        } else {
            // Calculate days in current month so far (1st to Today)
            daysToCount = now.getDate();
        }

        let sum = 0;
        let count = 0;

        for (let i = 0; i < daysToCount; i++) {
            const d = new Date(now);
            d.setDate(d.getDate() - i);
            const ds = d.toLocaleDateString('en-CA');
            const val = habit.logs[ds];

            if (val !== undefined && val !== null && val !== '') {
                count++;
                if (typeof val === 'number') sum += val;
                else if (typeof val === 'string' && !isNaN(Number(val))) sum += Number(val);
                else if (habit.type === 'toggle' && val) sum += 1;
            }
        }

        const denominator = period === 'week' ? 7 : 30;

        // For time/toggle, return "Count / DaysPassed"
        if (habit.type === 'time' || habit.type === 'toggle') {
            return `${count}/${denominator}`;
        }

        // For numeric/counter, return Sum
        if (sum > 9999) return `${(sum / 1000).toFixed(1)}k`;
        return sum.toLocaleString();
    };

    const renderInput = () => {
        const unitLabel = habit.unit || 'steps';
        const dailyTarget = habit.dailyTarget || 10000;

        switch (habit.type) {
            case 'counter':
                const labels = habit.options || ['0', '1', '2'];
                return (
                    <div className="flex gap-2">
                        {labels.map((label, idx) => {
                            const val = idx; // 0, 1, 2...
                            return (
                                <button
                                    key={val}
                                    onClick={() => onUpdate(habit.id, today, val)}
                                    className={`px-3 h-10 rounded-lg text-xs font-bold transition-all border border-white/5 ${currentValue === val
                                        ? 'bg-purple-600/80 text-white shadow-lg border-purple-500'
                                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {label}
                                </button>
                            );
                        })}
                    </div>
                );
            case 'time':
                return (
                    <input
                        type="time"
                        value={currentValue ? String(currentValue) : ''}
                        onChange={(e) => onUpdate(habit.id, today, e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-lg focus:outline-none focus:border-purple-500 w-32"
                    />
                );
            case 'numeric':
                return (
                    <div className="flex flex-col items-start">
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                placeholder="0"
                                value={currentValue ?? ''}
                                onChange={(e) => onUpdate(habit.id, today, Number(e.target.value))}
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-lg focus:outline-none focus:border-purple-500 w-28"
                            />
                            <span className="text-sm text-gray-500">{unitLabel}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 mt-1 pl-1">Target: {dailyTarget.toLocaleString()}</span>
                    </div>
                );
            case 'toggle':
            default:
                return (
                    <button
                        onClick={() => onUpdate(habit.id, today, currentValue ? '' : 1)}
                        className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 border ${currentValue
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                            : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white'
                            }`}
                    >
                        {currentValue ? 'Completed' : 'Mark Done'}
                    </button>
                )
        }
    };

    return (
        <div className="glass p-6 flex flex-row items-center justify-between h-56 transition-all hover:bg-slate-800/50 group relative overflow-hidden">
            {/* Left Side: Info & Inputs */}
            <div className="flex flex-col justify-between h-full z-10 max-w-[65%] w-full">
                <div>
                    <h3 className="font-bold text-xl mb-1 truncate" style={{ color: habit.color }}>{habit.name}</h3>
                    <div className="flex items-center gap-2 text-gray-400 text-xs uppercase tracking-wider mb-4">
                        <span>{habit.type}</span>
                        <span>•</span>
                        <span>🔥 {streak} Streak</span>
                    </div>
                </div>

                <div className="mb-4">
                    {renderInput()}
                </div>

                {/* Stats Footer */}
                <div className="flex items-center gap-4 text-xs">
                    <div className="flex flex-col">
                        <span className="text-gray-500 uppercase text-[9px] tracking-wider">Weekly</span>
                        <span className="text-white font-mono">{getStats('week')}</span>
                    </div>
                    <div className="w-[1px] h-6 bg-white/10"></div>
                    <div className="flex flex-col">
                        <span className="text-gray-500 uppercase text-[9px] tracking-wider">Monthly</span>
                        <span className="text-white font-mono">{getStats('month')}</span>
                    </div>
                </div>
            </div>

            {/* Right Side: Circular Progress */}
            <div className="flex items-center justify-center relative z-10 w-[30%]">
                <div className="relative">
                    <CircularProgress progress={getProgress()} size={90} strokeWidth={6} color={habit.color}>
                        <span className="text-xs font-bold text-white/80">
                            {Math.round(getProgress())}%
                        </span>
                    </CircularProgress>
                </div>
            </div>

            {/* Background glow effect based on completion */}
            {getProgress() === 100 && (
                <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent blur-2xl -z-0 pointer-events-none" />
            )}
        </div>
    );
}
