import { useEffect, useRef } from 'react';
import { useMood } from '../context/MoodContext';
import { Mood } from '../types';

const SLEEP_TIMEOUT = 5 * 60 * 1000; // 5 minutes to sleep

export const useMoodLogic = () => {
    const { currentMood, setMood } = useMood();
    const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const resetIdleTimer = () => {
        if (idleTimer.current) clearTimeout(idleTimer.current);

        // If we are active (IDLE or FOCUSED), schedule sleep
        if (currentMood !== Mood.SLEEP) {
            idleTimer.current = setTimeout(() => {
                setMood(Mood.SLEEP);
            }, SLEEP_TIMEOUT);
        }
    };

    const wakeUp = () => {
        if (currentMood === Mood.SLEEP) {
            setMood(Mood.IDLE);
            resetIdleTimer();
        }
    };

    // Initialize & Watch inputs (Placeholder for Phase 1b: true activity monitoring)
    useEffect(() => {
        resetIdleTimer();

        const handleActivity = () => {
            resetIdleTimer();
            if (currentMood === Mood.SLEEP) {
                wakeUp();
            }
        };

        window.addEventListener('mousemove', handleActivity);
        window.addEventListener('keydown', handleActivity);

        return () => {
            if (idleTimer.current) clearTimeout(idleTimer.current);
            window.removeEventListener('mousemove', handleActivity);
            window.removeEventListener('keydown', handleActivity);
        };
    }, [currentMood, setMood]);

    return {
        currentMood,
        wakeUp // Exposed for manual triggers if needed
    };
};
