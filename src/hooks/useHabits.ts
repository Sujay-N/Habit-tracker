'use client';

import { useState, useEffect } from 'react';
import { Habit, HabitType } from '@/types/habit';

// Bumped version to force re-seeding for the name updates
const BASE_STORAGE_KEY = 'habit-tracker-data-v1.5';

export function useHabits(userId?: string | null) {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const storageKey = userId ? `${BASE_STORAGE_KEY}-${userId}` : BASE_STORAGE_KEY;

    useEffect(() => {
        setIsLoaded(false);

        const stored = localStorage.getItem(storageKey);
        if (stored) {
            const parsed = JSON.parse(stored);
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
            // 1. Wake up time (Time)
            { id: '1', name: 'Wake up time', type: 'time', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#f59e0b' },

            // 2. Guru Pooja (Yes/No)
            { id: '2', name: 'Guru Pooja', type: 'toggle', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#fbbf24' },

            // 3. Upa Yoga (Yes/No)
            { id: '3', name: 'Upa Yoga', type: 'toggle', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#a3e635' },

            // 4. Surya Kriya (Cycles)
            { id: '4', name: 'Surya Kriya', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 3, unit: 'cycles', color: '#f97316' },

            // 5. Yoga Namaskar (Cycles)
            { id: '5', name: 'Yoga Namaskar', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 3, unit: 'cycles', color: '#ef4444' },

            // 6. Asanas (Intensity)
            { id: '6', name: 'Asanas', type: 'counter', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#8b5cf6' },

            // 7. Shakti Chalana Kriya (Intensity)
            { id: '7', name: 'Shakti Chalana Kriya', type: 'counter', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#3b82f6' },

            // 8. Shambhavi (Intensity)
            { id: '8', name: 'Shambhavi', type: 'counter', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#06b6d4' },

            // --- NEW HABITS ---

            // 9. Shoonya (0,1,2)
            { id: '9', name: 'Shoonya', type: 'counter', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#6366f1' },

            // 10. Hanuman Chalisa (Numeric - Times)
            { id: '10', name: 'Hanuman Chalisa', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 1, unit: 'times', color: '#ec4899' },

            // 11. HRHK (Numeric - Cycles)
            { id: '11', name: 'HRHK', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 1, unit: 'cycles', color: '#be185d' },

            // 12. Book Reading (Numeric - Pages) - Note: Ignoring "Book Name" for now as per MVP constraints on logs type
            { id: '12', name: 'Book Reading', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 20, unit: 'pages', color: '#14b8a6' },

            // 13. Steps (Numeric)
            { id: '13', name: 'Steps', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 10000, unit: 'steps', color: '#10b981' },

            // 14. Breath Watching (Numeric - Mins)
            { id: '14', name: 'Breath Watching', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 15, unit: 'mins', color: '#0ed7b5' },

            // 15. IE Crash Course (Numeric - Times)
            { id: '15', name: 'IE Crash Course', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 1, unit: 'times', color: '#fcd34d' },

            // 16. Devi Stuti (Numeric - Times)
            { id: '16', name: 'Devi Stuti', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 1, unit: 'times', color: '#f87171' },

            // 17. Greyscale enabled at (Time)
            { id: '17', name: 'Greyscale Enabled', type: 'time', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#94a3b8' },

            // 18. Phone last used at (Time)
            { id: '18', name: 'Phone Last Used', type: 'time', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#64748b' },

            // 19. Sleeping time (Time)
            { id: '19', name: 'Sleeping Time', type: 'time', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#475569' },

            // 20. Supplements taken? (Yes, No, Partial)
            { id: '20', name: 'Supplements', type: 'counter', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, options: ['No', 'Partial', 'Yes'], color: '#a855f7' },

            // 21. 10 mins of sunlight? (Yes, No)
            { id: '21', name: 'Sunlight (10m)', type: 'toggle', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#fde047' },

            // 22. Washed face twice? (Yes, No)
            { id: '22', name: 'Washed face twice?', type: 'toggle', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#60a5fa' },

            // 23. Combed hair twice? (Yes, No)
            { id: '23', name: 'Combed hair twice?', type: 'toggle', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, color: '#f472b6' },

            // 24. Sleep Duration (Numeric - Hours) - Auto Calculated
            { id: '24', name: 'Sleep Duration', type: 'numeric', startDate: new Date().toISOString(), logs: {}, targetPerWeek: 7, dailyTarget: 7, unit: 'hrs', color: '#1e293b' },
        ]);
    };

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(storageKey, JSON.stringify(habits));
        }
    }, [habits, isLoaded, storageKey]);

    // Auto-calculate Sleep Duration whenever habits change
    useEffect(() => {
        if (!isLoaded || habits.length === 0) return;

        const wakeHabit = habits.find(h => h.id === '1');
        const sleepHabit = habits.find(h => h.id === '19'); // Sleeping Time

        // We need to update habit 24 (Sleep Duration) if 1 and 19 are present
        const today = new Date().toLocaleDateString('en-CA');

        // Logic: 
        // Sleep Duration for TODAY = (Wake up TODAY) - (Sleep Time YESTERDAY)
        // We need yesterday's date
        const d = new Date();
        d.setDate(d.getDate() - 1);
        const yesterday = d.toLocaleDateString('en-CA');

        const wakeTime = wakeHabit?.logs[today]; // "HH:MM"
        const sleepTime = sleepHabit?.logs[yesterday]; // "HH:MM"

        if (wakeTime && sleepTime && typeof wakeTime === 'string' && typeof sleepTime === 'string') {
            const [wH, wM] = wakeTime.split(':').map(Number);
            const [sH, sM] = sleepTime.split(':').map(Number);

            // Calculate duration
            // If sleep is 23:00 and wake is 06:00
            // Sleep minutes from midnight: (24*60) - (23*60 + 00) = 60 mins
            // Wake minutes from midnight: 6*60 + 0 = 360 mins
            // Total = 420 mins = 7 hours

            // If sleep is 01:00 (next day techncially) and wake is 08:00
            // This logic presumes "Sleeping Time" log for "Yesterday" means the time they went to bed ON that calendar date.
            // If they went to bed at 1AM on Tuesday, they usually log it for Monday? 
            // Or if they log 01:00 on Tuesday (Previous Night), that's tricky.
            // Let's assume standard 24h behavior:
            // Case A: Sleep 22:00, Wake 06:00 -> (24 - 22) + 6 = 8
            // Case B: Sleep 01:00, Wake 07:00 -> (24 + 7) - 1 ?? No.

            let startMins = sH * 60 + sM;
            let endMins = wH * 60 + wM;

            // If start time is very small (e.g. 01:00), we might assume it was post-midnight but logged for "Yesterday"?
            // Actually, if users log "Sleep Time" for Monday as "01:00", does that mean Monday morning or Monday night (Tuesday morning)?
            // Usually "Sleeping Time" for a day means "When I went to sleep at the end of this day".
            // So 01:00 likely means 25:00.

            // Simple heuristic: If sleep time is < 12:00, assume it's post-midnight (next day relative to the date).
            // So add 24h to endMins? No.

            let durationMins = 0;
            if (sH > 12 && wH < 12) {
                // Crossed midnight (Normal case: 23:00 -> 06:00)
                const minsUntilMidnight = (24 * 60) - startMins;
                durationMins = minsUntilMidnight + endMins;
            } else if (sH < 12 && wH < 12) {
                // Late sleep (01:00 -> 08:00) - Both AM
                // If logged for "Yesterday", 01:00 means 25:00 relative to yesterday start?
                // Or does it mean 01:00 on Yesterday morning?
                // Ambiguity here.
                // Let's assume if it's < 12, it's the *following* morning of that date.
                // Actually, simplest is: (24*60 - startMins) + endMins if Start > End mathematically?
                if (endMins < startMins) {
                    // 01:00 -> 08:00 (start < end) -> 7 hours. simple subtraction?
                    // No, usually "Sleep Time" for Monday = Monday Night.
                    // So if I say Monday Sleep = 01:00, I mean Tuesday 1 AM.
                    // Monday Wake = 06:00 (Monday Morning).

                    // Wait, we are comparing Wake TODAY vs Sleep YESTERDAY.
                    // Sleep Yesterday (Monday) = 23:00. Wake Today (Tuesday) = 07:00.
                    // Duration = (24-23) + 7 = 8.

                    // If Sleep Yesterday (Monday) = 01:00. Wake Today (Tuesday) = 07:00.
                    // This implies I went to sleep at 1AM Tuesday?
                    // (24 + 7) - (24 + 1) = 6 hours?
                    // Logic: If sleep time < 14 (2pm), add 24h to it?
                    const adjustedStartH = sH < 14 ? sH + 24 : sH;
                    const minsUntilMidnight = (24 * 60) - (sH * 60 + sM); // This is wrong if sH > 24

                    // Let's use Date objects
                    const dStart = new Date();
                    dStart.setHours(sH, sM, 0);
                    if (sH < 14) dStart.setDate(dStart.getDate() + 1); // treating 1AM as next day

                    const dEnd = new Date();
                    dEnd.setHours(wH, wM, 0);
                    dEnd.setDate(dStart.getDate()); // Match dates roughly?

                    // Actually, Wake is TODAY. Sleep is YESTERDAY's log.
                    // If Sleep log (Yesterday) is 23:00. That is Yesterday 23:00.
                    // If Sleep log (Yesterday) is 01:00. That is Yesterday+1 01:00 (Today 01:00).

                    // Wake is Today 07:00.

                    let sleepTimestamp = sH * 60 + sM;
                    if (sH < 14) sleepTimestamp += 24 * 60; // 01:00 -> 25:00

                    const wakeTimestamp = (wH * 60 + wM) + (24 * 60); // Always "Next Day" relative to Yesterday's start?

                    durationMins = wakeTimestamp - sleepTimestamp;
                } else {
                    // sH > 14 (e.g. 23:00)
                    const sleepTimestamp = sH * 60 + sM;
                    const wakeTimestamp = (wH * 60 + wM) + (24 * 60); // Today is +24h relative to Yesterday
                    durationMins = wakeTimestamp - sleepTimestamp;
                }
            }

            // Simpler approach for v1: (24 - sH) + wH. Ignore minutes for a sec?
            // Let's be precise.

            // Standard assumption: Sleep Time (Yesterday Log) is PM or early AM (next day).
            // Wake Time (Today Log) is AM.
            // Today is +1 day from Yesterday.

            let sMins = sH * 60 + sM;
            if (sH < 12) sMins += 24 * 60; // Treat 1AM as 25:00

            const wMins = (wH * 60 + wM) + (24 * 60); // Wake is always on "Next Day" relative to Yesterday's 00:00

            const diff = wMins - sMins;
            const hours = Number((diff / 60).toFixed(1));

            // Update Habit 24
            // Check if value actually changed to avoid infinite loop
            const durationHabit = habits.find(h => h.id === '24');
            if (durationHabit && durationHabit.logs[today] !== hours) {
                const newLogs = { ...durationHabit.logs, [today]: hours };
                const updatedHabits = habits.map(h => h.id === '24' ? { ...h, logs: newLogs } : h);
                setHabits(updatedHabits);
            }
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
        setHabits(prev => prev.map(h => {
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
