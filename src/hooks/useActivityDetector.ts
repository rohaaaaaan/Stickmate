import { useEffect, useRef } from 'react';
import { useBehavior } from '../context/BehaviorContext';

// Simple idle time thresholds (in seconds)
const FOCUSED_THRESHOLD = 3; // Show focused if idle < 3 seconds
const SLEEP_THRESHOLD = 300; // 5 minutes for sleep

// States that should NOT be interrupted by activity detection
const PROTECTED_STATES = ['playful', 'reminder', 'annoyed', 'walking', 'waving', 'dancing', 'stretching'];

export function useActivityDetector() {
    const { state, dispatch } = useBehavior();
    const stateRef = useRef(state);
    const handlerRef = useRef<((data: UserActivityData) => void) | null>(null);

    // Keep state ref in sync
    stateRef.current = state;

    useEffect(() => {
        // Only set up handler once
        if (handlerRef.current) return;

        handlerRef.current = (data: UserActivityData) => {
            const { idleTime } = data;
            const currentState = stateRef.current;

            // Don't interrupt protected states (animations, reminders, etc.)
            if (PROTECTED_STATES.includes(currentState)) {
                return;
            }

            // Simple state logic based on idle time
            if (idleTime < FOCUSED_THRESHOLD) {
                // User is active - should be focused
                if (currentState === 'idle') {
                    dispatch({ type: 'TYPING_STARTED' });
                } else if (currentState === 'sleep') {
                    dispatch({ type: 'ACTIVITY_DETECTED' });
                }
            } else if (idleTime >= SLEEP_THRESHOLD) {
                // Long inactivity - sleep
                if (currentState === 'idle') {
                    dispatch({ type: 'INACTIVITY_TIMEOUT' });
                }
            } else {
                // idleTime is between FOCUSED_THRESHOLD and SLEEP_THRESHOLD
                // User stopped being active - return to idle
                if (currentState === 'focused') {
                    dispatch({ type: 'TYPING_STOPPED' });
                }
            }
        };

        window.electronAPI?.onUserActivity(handlerRef.current);
    }, [dispatch]);
}
