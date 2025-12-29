'use client';

import { useState, useEffect } from 'react';
import { Habit, HabitType } from '@/types/habit';

const BASE_STORAGE_KEY = 'habit-tracker-data';

export function useHabits(userId?: string | null) {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const storageKey = userId ? `${BASE_STORAGE_KEY}-${userId}` : BASE_STORAGE_KEY;

    useEffect(() => {
        setIsLoaded(false);

        const stored = localStorage.getItem(storageKey);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (parsed.length > 0 && !parsed[0].logs) {
                seedHabits();
            } else {
                setHabits(parsed);
            }
        } else {
            seedHabits();
        }
        setIsLoaded(true);
    }, [storageKey]);

    const seedHabits = () => {
        setHabits([
            { id: '1', name: 'Shambhavi', type: 'counter', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#8b5cf6' },
            { id: '2', name: 'Yogasanas', type: 'counter', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#10b981' },
            { id: '3', name: 'Wake up', type: 'time', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#f59e0b' },
            { id: '4', name: 'Steps', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#ec4899' },
            { id: '5', name: 'Read Book', type: 'toggle', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#3b82f6' },
            { id: '6', name: 'Drink Water', type: 'toggle', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#06b6d4' },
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
