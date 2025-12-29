'use client';

import { useState, useEffect } from 'react';
import { Habit, HabitType } from '@/types/habit';

// Bumped version to force re-seeding for the new list order
const BASE_STORAGE_KEY = 'habit-tracker-data-v1.3';

export function useHabits(userId?: string | null) {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const storageKey = userId ? `${BASE_STORAGE_KEY}-${userId}` : BASE_STORAGE_KEY;

    useEffect(() => {
        setIsLoaded(false);

        const stored = localStorage.getItem(storageKey);
        if (stored) {
            const parsed = JSON.parse(stored);
            // Simple validation to ensure it's an array
            if (Array.isArray(parsed) && parsed.length > 0) {
                setHabits(parsed);
            } else {
                seedHabits();
            }
        } else {
            seedHabits();
        }
        setIsLoaded(true);
    }, [storageKey]);

    const seedHabits = () => {
        setHabits([
            // 1. Wake up time
            {
                id: '1',
                name: 'Wake up time',
                type: 'time',
                startDate: new Date().toISOString(),
                logs: {},
                targetPerWeek: 7,
                color: '#f59e0b' // Amber
            },
            // 2. Guru Pooja (Yes/No)
            {
                id: '2',
                name: 'Guru Pooja',
                type: 'toggle',
                startDate: new Date().toISOString(),
                logs: {},
                targetPerWeek: 7,
                color: '#fbbf24' // Amber-400
            },
            // 3. Upa Yoga (Yes/No)
            {
                id: '3',
                name: 'Upa Yoga',
                type: 'toggle',
                startDate: new Date().toISOString(),
                logs: {},
                targetPerWeek: 7,
                color: '#a3e635' // Lime
            },
            // 4. Surya Kriya (Counter - No. of cycles) -> Numeric
            {
                id: '4',
                name: 'Surya Kriya',
                type: 'numeric',
                startDate: new Date().toISOString(),
                logs: {},
                targetPerWeek: 7,
                dailyTarget: 3, // Assuming 3 cycles as a common target base, user can exceed
                unit: 'cycles',
                color: '#f97316' // Orange
            },
            // 5. Yoga Namaskar (Counter - No. of cycles) -> Numeric
            {
                id: '5',
                name: 'Yoga Namaskar',
                type: 'numeric',
                startDate: new Date().toISOString(),
                logs: {},
                targetPerWeek: 7,
                dailyTarget: 3,
                unit: 'cycles',
                color: '#ef4444' // Red
            },
            // 6. Asanas (Counter 0,1,2)
            {
                id: '6',
                name: 'Asanas',
                type: 'counter',
                startDate: new Date().toISOString(),
                logs: {},
                targetPerWeek: 7,
                color: '#8b5cf6' // Violet
            },
            // 7. Shakti Chalana Kriya (Counter 0,1,2)
            {
                id: '7',
                name: 'Shakti Chalana Kriya',
                type: 'counter',
                startDate: new Date().toISOString(),
                logs: {},
                targetPerWeek: 7,
                color: '#3b82f6' // Blue
            },
            // 8. Shambhavi (0,1,2)
            {
                id: '8',
                name: 'Shambhavi',
                type: 'counter',
                startDate: new Date().toISOString(),
                logs: {},
                targetPerWeek: 7,
                color: '#06b6d4' // Cyan
            },
        ]);
    };

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(storageKey, JSON.stringify(habits));
        }
    }, [habits, isLoaded, storageKey]);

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
