'use client';

import { useState } from 'react';
import { useHabits } from '@/hooks/useHabits';
import HabitGrid from '@/components/HabitGrid';
import Heatmap from '@/components/Heatmap';
import { calculateProjections } from '@/app/lib/analytics';
import { HabitType } from '@/types/habit';
import UserHeader from '@/components/UserHeader';

import { useSession } from "next-auth/react";

export default function Home() {
    const { data: session } = useSession();
    const { habits, addHabit, updateHabitLog, isLoaded } = useHabits(session?.user?.email);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newHabitName, setNewHabitName] = useState('');
    const [newHabitType, setNewHabitType] = useState<HabitType>('toggle');

    if (!isLoaded) return <div className="flex items-center justify-center h-screen text-white">Loading...</div>;

    // Global Projections (Aggregation)
    const totalCompleted = habits.reduce((acc, h) => acc + Object.keys(h.logs).length, 0);
    const totalProjected = habits.reduce((acc, h) => acc + calculateProjections(h).projectedYearEnd.ifCurrentRate, 0);
    const totalPerfect = habits.reduce((acc, h) => acc + calculateProjections(h).projectedYearEnd.ifPerfect, 0);

    const handleAddHabit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newHabitName.trim()) {
            addHabit(newHabitName, newHabitType);
            setNewHabitName('');
            setNewHabitType('toggle');
            setIsModalOpen(false);
        }
    };

    return (
        <main className="min-h-screen p-8 pb-32 relative max-w-7xl mx-auto">
            <header className="flex justify-between items-start mb-16 pt-8 gap-4 px-4">
                <div className="flex-1"></div>

                <div className="text-center flex-none">
                    <h1 className="text-5xl font-extrabold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-purple-100 to-indigo-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                        Habit Tracker
                    </h1>
                    <p className="text-gray-400">Build your consistency, day by day.</p>
                </div>

                <div className="flex-1 flex justify-end">
                    <UserHeader />
                </div>
            </header>

            {/* Analytics Overview - Centered & Elegant */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <div className="glass p-8 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors group">
                    <p className="text-gray-400 text-xs font-semibold tracking-widest uppercase mb-3">Total Activities</p>
                    <p className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 group-hover:scale-110 transition-transform duration-300">{totalCompleted}</p>
                </div>
                <div className="glass p-8 flex flex-col items-center justify-center text-center border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.1)] relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
                    <p className="text-purple-300 text-xs font-semibold tracking-widest uppercase mb-3">Projected (Current)</p>
                    <p className="text-5xl font-bold text-white mb-1">{totalProjected}</p>
                </div>
                <div className="glass p-8 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors group">
                    <p className="text-gray-400 text-xs font-semibold tracking-widest uppercase mb-3">Max Potential</p>
                    <p className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-emerald-200 to-emerald-600 group-hover:scale-110 transition-transform duration-300">{totalPerfect}</p>
                </div>
            </section>

            {/* Heatmap */}
            <section className="mb-16">
                <Heatmap habits={habits} />
            </section>

            {/* Habits Grid */}
            <section>
                <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-2xl font-bold">Active Habits</h2>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
                </div>
                <HabitGrid habits={habits} onUpdate={updateHabitLog} />
            </section>

            {/* Floating Action Button */}
            <button
                onClick={() => setIsModalOpen(true)}
                className="fixed bottom-10 right-10 w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-90 z-40 fab-glow group"
            >
                <span className="text-3xl font-light group-hover:text-white">+</span>
            </button>

            {/* Add Habit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="glass p-8 w-full max-w-md animate-in fade-in zoom-in duration-200">
                        <h2 className="text-2xl font-bold mb-4">New Habit</h2>
                        <form onSubmit={handleAddHabit}>
                            <div className="mb-4">
                                <label className="block text-sm text-gray-400 mb-1">Habit Name</label>
                                <input
                                    type="text"
                                    placeholder="E.g. Morning Jog"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
                                    value={newHabitName}
                                    onChange={(e) => setNewHabitName(e.target.value)}
                                    autoFocus
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm text-gray-400 mb-1">Tracking Type</label>
                                <select
                                    value={newHabitType}
                                    onChange={(e) => setNewHabitType(e.target.value as HabitType)}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500 transition-colors [&>option]:bg-slate-900"
                                >
                                    <option value="toggle">✅ Checkbox (Done/Not Done)</option>
                                    <option value="counter">🔢 Counter (0, 1, 2...)</option>
                                    <option value="numeric">📊 Numeric (Steps, Pages, etc)</option>
                                    <option value="time">⏰ Time (Wake up, Sleep)</option>
                                </select>
                            </div>

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white font-medium transition-colors"
                                >
                                    Create
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
}
