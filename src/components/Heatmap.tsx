import { useMemo } from 'react';
import { generateHeatmapData } from '@/app/lib/analytics';
import { Habit } from '@/types/habit';

interface HeatmapProps {
    habits: Habit[];
}

export default function Heatmap({ habits }: HeatmapProps) {
    const data = useMemo(() => generateHeatmapData(habits), [habits]);

    const days = useMemo(() => {
        const year = new Date().getFullYear();
        const d = [];
        const start = new Date(year, 0, 1);
        const end = new Date(year, 11, 31);

        for (let dt = new Date(start); dt <= end; dt.setDate(dt.getDate() + 1)) {
            d.push(new Date(dt));
        }
        return d;
    }, []);

    const getColor = (count: number) => {
        if (!count) return 'bg-white/5'; // Empty state matches glass border
        if (count >= 10) return 'bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]'; // High intensity
        if (count >= 5) return 'bg-purple-500/80';
        if (count >= 3) return 'bg-purple-500/60';
        return 'bg-purple-500/40';
    };

    return (
        <div className="w-full">
            <div className="flex justify-between items-end mb-4 px-1">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Consistency Map</h3>
                <div className="flex items-center gap-1 text-[10px] text-gray-500">
                    <span>Less</span>
                    <div className="w-2 h-2 rounded-[2px] bg-white/5"></div>
                    <div className="w-2 h-2 rounded-[2px] bg-purple-500/40"></div>
                    <div className="w-2 h-2 rounded-[2px] bg-purple-500/80"></div>
                    <div className="w-2 h-2 rounded-[2px] bg-purple-500 shadow-[0_0_5px_rgba(168,85,247,0.8)]"></div>
                    <span>More</span>
                </div>
            </div>
            <div className="glass p-8 w-full overflow-x-auto">
                <div className="flex gap-1 min-w-[800px]">
                    <div className="grid grid-rows-7 grid-flow-col gap-[3px] w-full">
                        {days.map((day) => {
                            const dateStr = day.toISOString().split('T')[0];
                            const count = data[dateStr] || 0;
                            return (
                                <div
                                    key={dateStr}
                                    title={`${dateStr}: ${count} habits`}
                                    className={`w-3 h-3 rounded-sm ${getColor(count)} transition-all duration-300 hover:scale-125`}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
