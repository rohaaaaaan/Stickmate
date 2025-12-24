import { createContext, useContext, useState, type ReactNode } from 'react';
import { Mood, type MoodState } from '../types';

const MoodContext = createContext<MoodState | undefined>(undefined);

export const MoodProvider = ({ children }: { children: ReactNode }) => {
    const [currentMood, setMood] = useState<Mood>(Mood.IDLE);

    return (
        <MoodContext.Provider value={{ currentMood, setMood }}>
            {children}
        </MoodContext.Provider>
    );
};

export const useMood = () => {
    const context = useContext(MoodContext);
    if (!context) {
        throw new Error('useMood must be used within a MoodProvider');
    }
    return context;
};
