import { useEffect, useRef } from 'react';
import { useBehavior } from '../context/BehaviorContext';
import type { ReminderType } from '../state/stateMachine';

// Configuration
const REMINDER_INTERVAL_MS = 45 * 60 * 1000; // 45 minutes between reminders
const REMINDER_AUTO_DISMISS_MS = 15 * 1000; // Auto-dismiss after 15 seconds
const NIGHT_HOUR_START = 22; // 10 PM
const NIGHT_HOUR_END = 6; // 6 AM

// Rotation of reminder types (deterministic, no randomness)
const REMINDER_ROTATION: ReminderType[] = ['water', 'break', 'stretch'];

export function useReminderSystem() {
    const { state, context, dispatch } = useBehavior();
    const reminderIndexRef = useRef(0);
    const autoDismissTimerRef = useRef<number | null>(null);

    // Main reminder scheduling
    useEffect(() => {
        const checkReminder = () => {
            // Only trigger from idle state
            if (state !== 'idle') return;

            const now = Date.now();
            const timeSinceLastReminder = now - context.lastReminderTime;

            // Check if enough time has passed
            if (timeSinceLastReminder < REMINDER_INTERVAL_MS) return;

            // Determine reminder type
            const hour = new Date().getHours();
            let reminderType: ReminderType;

            // Night reminder takes priority
            if (hour >= NIGHT_HOUR_START || hour < NIGHT_HOUR_END) {
                reminderType = 'sleep';
            } else {
                // Rotate through reminder types deterministically
                reminderType = REMINDER_ROTATION[reminderIndexRef.current % REMINDER_ROTATION.length];
                reminderIndexRef.current++;
            }

            dispatch({ type: 'REMINDER_TRIGGER', reminderType });
        };

        // Check every minute
        const interval = setInterval(checkReminder, 60 * 1000);

        // Initial check
        checkReminder();

        return () => clearInterval(interval);
    }, [state, context.lastReminderTime, dispatch]);

    // Auto-dismiss reminder after timeout
    useEffect(() => {
        if (state === 'reminder') {
            autoDismissTimerRef.current = window.setTimeout(() => {
                dispatch({ type: 'REMINDER_IGNORED' });
            }, REMINDER_AUTO_DISMISS_MS);
        } else {
            if (autoDismissTimerRef.current) {
                clearTimeout(autoDismissTimerRef.current);
                autoDismissTimerRef.current = null;
            }
        }

        return () => {
            if (autoDismissTimerRef.current) {
                clearTimeout(autoDismissTimerRef.current);
            }
        };
    }, [state, dispatch]);
}
