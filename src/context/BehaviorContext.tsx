import { createContext, useContext, useReducer, useCallback } from 'react';
import type { ReactNode } from 'react';
import type {
    BehaviorState,
    BehaviorEvent,
    BehaviorContext as FSMContext,
} from '../state/stateMachine';
import {
    transition,
    initialContext,
    REMINDER_MESSAGES,
} from '../state/stateMachine';

interface BehaviorContextValue {
    state: BehaviorState;
    context: FSMContext;
    currentReminderMessage: string | null;
    dispatch: (event: BehaviorEvent) => void;
    poke: () => void;
    dismissReminder: () => void;
}

const BehaviorContext = createContext<BehaviorContextValue | null>(null);

interface State {
    behaviorState: BehaviorState;
    context: FSMContext;
}

function reducer(state: State, event: BehaviorEvent): State {
    const result = transition(state.behaviorState, event, state.context);
    return {
        behaviorState: result.state,
        context: result.context,
    };
}

export function BehaviorProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(reducer, {
        behaviorState: 'entering',  // Start with entrance animation
        context: initialContext,
    });

    const poke = useCallback(() => {
        dispatch({ type: 'USER_POKE' });
    }, []);

    const dismissReminder = useCallback(() => {
        dispatch({ type: 'REMINDER_DISMISSED' });
    }, []);

    const currentReminderMessage = state.context.currentReminder
        ? REMINDER_MESSAGES[state.context.currentReminder]
        : null;

    return (
        <BehaviorContext.Provider
            value={{
                state: state.behaviorState,
                context: state.context,
                currentReminderMessage,
                dispatch,
                poke,
                dismissReminder,
            }}
        >
            {children}
        </BehaviorContext.Provider>
    );
}

export function useBehavior() {
    const context = useContext(BehaviorContext);
    if (!context) {
        throw new Error('useBehavior must be used within BehaviorProvider');
    }
    return context;
}
