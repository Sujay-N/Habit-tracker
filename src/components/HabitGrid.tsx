import { Habit } from '@/types/habit';
import HabitCard from './HabitCard';

interface HabitGridProps {
    habits: Habit[];
    onUpdate: (id: string, date: string, value: string | number) => void;
}

export default function HabitGrid({ habits, onUpdate }: HabitGridProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {habits.map(habit => (
                <HabitCard key={habit.id} habit={habit} onUpdate={onUpdate} />
            ))}
        </div>
    );
}
