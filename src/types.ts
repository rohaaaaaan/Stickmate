export const Mood = {
    IDLE: 'IDLE',
    FOCUSED: 'FOCUSED',
    SLEEP: 'SLEEP',
    REMINDER: 'REMINDER',
} as const;

export type Mood = (typeof Mood)[keyof typeof Mood];

export interface MoodState {
    currentMood: Mood;
    setMood: (mood: Mood) => void;
}

declare global {
    interface UserActivityData {
        isActive: boolean;
        idleTime: number;
        justBecameActive: boolean;
        justBecameIdle: boolean;
    }

    interface Window {
        electronAPI: {
            quit: () => void;
            onCpuUpdate: (callback: (load: number) => void) => void;
            startDrag: () => void;
            moveDrag: (deltaX: number, deltaY: number) => void;
            setMouseEvents: (enable: boolean) => void;
            onUserActivity: (callback: (data: UserActivityData) => void) => void;
        };
    }
}
