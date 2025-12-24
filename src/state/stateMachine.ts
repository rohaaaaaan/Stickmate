// FSM State Machine for StickMate behavior

export type BehaviorState =
    | 'entering'    // App opening animation
    | 'idle'
    | 'focused'
    | 'sleep'
    | 'playful'
    | 'reminder'
    | 'annoyed'
    | 'walking'
    | 'waving'
    | 'dancing'
    | 'stretching'
    | 'sitting'      // Relaxed sitting pose
    | 'peeking';     // Pop in from screen edge

export type BehaviorEvent =
    | { type: 'TYPING_STARTED' }
    | { type: 'TYPING_STOPPED' }
    | { type: 'ACTIVITY_DETECTED' }
    | { type: 'INACTIVITY_TIMEOUT' }
    | { type: 'USER_POKE' }
    | { type: 'USER_DOUBLE_POKE' }
    | { type: 'USER_LONG_POKE' }
    | { type: 'ANIMATION_COMPLETE' }
    | { type: 'APP_LOADED' }           // App startup complete
    | { type: 'START_WALKING' }
    | { type: 'START_WAVING' }
    | { type: 'START_DANCING' }
    | { type: 'START_STRETCHING' }
    | { type: 'START_SITTING' }        // Sit down
    | { type: 'START_PEEKING' }        // Pop in from edge
    | { type: 'REMINDER_TRIGGER'; reminderType: ReminderType }
    | { type: 'REMINDER_DISMISSED' }
    | { type: 'REMINDER_IGNORED' };

export type ReminderType = 'water' | 'break' | 'stretch' | 'sleep';

export interface BehaviorContext {
    ignoredReminderCount: number;
    currentReminder: ReminderType | null;
    lastReminderTime: number;
}

// Initial context
export const initialContext: BehaviorContext = {
    ignoredReminderCount: 0,
    currentReminder: null,
    lastReminderTime: 0,
};

// Deterministic state transitions - NO randomness, NO AI
export function transition(
    state: BehaviorState,
    event: BehaviorEvent,
    context: BehaviorContext
): { state: BehaviorState; context: BehaviorContext } {
    switch (state) {
        case 'idle':
            switch (event.type) {
                case 'TYPING_STARTED':
                    return { state: 'focused', context };
                case 'INACTIVITY_TIMEOUT':
                    return { state: 'sleep', context };
                case 'USER_POKE':
                    return { state: 'playful', context };
                case 'USER_DOUBLE_POKE':
                    return { state: 'dancing', context };
                case 'USER_LONG_POKE':
                    return { state: 'waving', context };
                case 'START_WALKING':
                    return { state: 'walking', context };
                case 'START_WAVING':
                    return { state: 'waving', context };
                case 'START_DANCING':
                    return { state: 'dancing', context };
                case 'START_STRETCHING':
                    return { state: 'stretching', context };
                case 'START_SITTING':
                    return { state: 'sitting', context };
                case 'START_PEEKING':
                    return { state: 'peeking', context };
                case 'REMINDER_TRIGGER':
                    return {
                        state: 'reminder',
                        context: {
                            ...context,
                            currentReminder: event.reminderType,
                            lastReminderTime: Date.now(),
                        },
                    };
                default:
                    return { state, context };
            }

        case 'focused':
            switch (event.type) {
                case 'TYPING_STOPPED':
                    return { state: 'idle', context };
                case 'USER_POKE':
                    return { state: 'playful', context };
                case 'START_WALKING':
                    return { state: 'walking', context };
                case 'START_WAVING':
                    return { state: 'waving', context };
                case 'START_DANCING':
                    return { state: 'dancing', context };
                case 'START_STRETCHING':
                    return { state: 'stretching', context };
                case 'START_SITTING':
                    return { state: 'sitting', context };
                case 'START_PEEKING':
                    return { state: 'peeking', context };
                case 'INACTIVITY_TIMEOUT':
                    return { state: 'sleep', context };
                default:
                    return { state, context };
            }

        case 'sleep':
            switch (event.type) {
                case 'ACTIVITY_DETECTED':
                case 'TYPING_STARTED':
                case 'USER_POKE':
                    return { state: 'idle', context };
                default:
                    return { state, context };
            }

        case 'playful':
            switch (event.type) {
                case 'ANIMATION_COMPLETE':
                    return { state: 'idle', context };
                default:
                    return { state, context };
            }

        case 'reminder':
            switch (event.type) {
                case 'REMINDER_DISMISSED':
                    return {
                        state: 'idle',
                        context: { ...context, ignoredReminderCount: 0, currentReminder: null },
                    };
                case 'REMINDER_IGNORED':
                    const newCount = context.ignoredReminderCount + 1;
                    if (newCount >= 3) {
                        return {
                            state: 'annoyed',
                            context: { ...context, ignoredReminderCount: newCount, currentReminder: null },
                        };
                    }
                    return {
                        state: 'idle',
                        context: { ...context, ignoredReminderCount: newCount, currentReminder: null },
                    };
                default:
                    return { state, context };
            }

        case 'annoyed':
            switch (event.type) {
                case 'ANIMATION_COMPLETE':
                    return { state: 'idle', context: { ...context, ignoredReminderCount: 0 } };
                default:
                    return { state, context };
            }

        case 'walking':
        case 'waving':
        case 'dancing':
        case 'stretching':
        case 'sitting':
        case 'peeking':
            switch (event.type) {
                case 'ANIMATION_COMPLETE':
                    return { state: 'idle', context };
                case 'USER_POKE':
                    return { state: 'idle', context };
                default:
                    return { state, context };
            }

        case 'entering':
            switch (event.type) {
                case 'ANIMATION_COMPLETE':
                case 'APP_LOADED':
                    return { state: 'idle', context };
                default:
                    return { state, context };
            }

        default:
            return { state, context };
    }
}

// Reminder messages (deterministic, no AI)
export const REMINDER_MESSAGES: Record<ReminderType, string> = {
    water: "Time for water 💧",
    break: "Take a short break 🌿",
    stretch: "Stretch a bit 🙆",
    sleep: "It's getting late 🌙",
};
