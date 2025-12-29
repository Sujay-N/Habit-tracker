'use client';

import { useState, useEffect } from 'react';
import { Habit, HabitType } from '@/types/habit';

const STORAGE_KEY = 'habit-tracker-data';

export function useHabits() {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            // Need to migrate old data if it exists in old format, but for this session we can just reset or handle gracefully
            // For MVP dev speed, I will just overwrite with requested defaults if the data looks old or user requests reset.
            // Checking if first item has 'logs' property
            const parsed = JSON.parse(stored);
            if (parsed.length > 0 && !parsed[0].logs) {
                // Migration or Reset: Let's Reset to the requested specific habits for this turn
                seedHabits();
            } else {
                setHabits(parsed);
            }
        } else {
            seedHabits();
        }
        setIsLoaded(true);
    }, []);

    const seedHabits = () => {
        setHabits([
            { id: '1', name: 'Shambhavi', type: 'counter', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#8b5cf6' },
            { id: '2', name: 'Yogasanas', type: 'counter', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#10b981' },
            { id: '3', name: 'Wake up time', type: 'time', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#f59e0b' },
            { id: '4', name: 'Steps', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#ec4899' },
        ]);
    };

    // Save to localStorage
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
        }
    }, [habits, isLoaded]);

    const addHabit = (name: string, type: HabitType = 'toggle') => {
        const newHabit: Habit = {
            id: crypto.randomUUID(),
            name,
            type,
            startDate: new Date().toISOString(),
            logs: {},
            targetPerWeek: 7,
            color: '#8b5cf6'
        };
        setHabits([...habits, newHabit]);
    };

    const updateHabitLog = (habitId: string, date: string, value: string | number) => {
        setHabits(habits.map(h => {
            if (h.id === habitId) {
                // If value is null/empty/0 for toggle, maybe remove key? 
                // For counter 0, user said 0,1,2 so 0 is a valid state? 
                // User said "0,1,2 for each day". 0 usually means not done or level 0.
                // Let's store whatever value is passed. 
                // If value is explicitly undefined/null, remove coordinate.

                const newLogs = { ...h.logs };
                if (value === '' || value === null) {
                    delete newLogs[date];
                } else {
                    newLogs[date] = value;
                }

                return { ...h, logs: newLogs };
            }
            return h;
        }));
    };

    const deleteHabit = (id: string) => {
        setHabits(habits.filter(h => h.id !== id));
    };

    return { habits, addHabit, updateHabitLog, deleteHabit, isLoaded };
}
