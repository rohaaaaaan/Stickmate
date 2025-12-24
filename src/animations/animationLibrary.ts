// StickMate Animation Library
// Collection of reusable animation presets for the stickman character

import type { Easing } from 'framer-motion';

export interface AnimationConfig {
    body?: object;
    head?: object;
    leftArm?: object;
    rightArm?: object;
    leftLeg?: object;
    rightLeg?: object;
    duration: number;
    loop?: boolean;
}

// Walking sideways animation - alternating leg and arm movement
export const walkingAnimation: AnimationConfig = {
    body: {
        x: [0, 10, 0, -10, 0],
        transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    leftArm: {
        rotate: [0, 20, 0, -20, 0],
        transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    rightArm: {
        rotate: [0, -20, 0, 20, 0],
        transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    leftLeg: {
        rotate: [0, 15, 0, -15, 0],
        transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    rightLeg: {
        rotate: [0, -15, 0, 15, 0],
        transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    duration: 0.8,
    loop: true
};

// Head rotation / looking around animation
export const lookAroundAnimation: AnimationConfig = {
    head: {
        rotate: [0, -15, 0, 15, 0],
        transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    duration: 2,
    loop: true
};

// Waving hello animation - right arm waves
export const wavingAnimation: AnimationConfig = {
    rightArm: {
        rotate: [0, -60, -40, -60, -40, -60, 0],
        transition: { duration: 1.5, ease: 'easeInOut' as Easing }
    },
    duration: 1.5,
    loop: false
};

// Dancing animation - full body groove
export const dancingAnimation: AnimationConfig = {
    body: {
        y: [0, -10, 0, -10, 0],
        rotate: [0, -5, 0, 5, 0],
        transition: { duration: 0.6, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    leftArm: {
        rotate: [0, 30, 0, -30, 0],
        transition: { duration: 0.6, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    rightArm: {
        rotate: [0, -30, 0, 30, 0],
        transition: { duration: 0.6, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    leftLeg: {
        rotate: [0, 10, 0, -10, 0],
        transition: { duration: 0.3, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    rightLeg: {
        rotate: [0, -10, 0, 10, 0],
        transition: { duration: 0.3, repeat: Infinity, ease: 'easeInOut' as Easing }
    },
    duration: 0.6,
    loop: true
};

// Stretching animation - arms up, body extends
export const stretchingAnimation: AnimationConfig = {
    body: {
        scaleY: [1, 1.05, 1],
        transition: { duration: 2, ease: 'easeInOut' as Easing }
    },
    leftArm: {
        rotate: [0, -150, -150, 0],
        y: [0, -20, -20, 0],
        transition: { duration: 2, ease: 'easeInOut' as Easing }
    },
    rightArm: {
        rotate: [0, 150, 150, 0],
        y: [0, -20, -20, 0],
        transition: { duration: 2, ease: 'easeInOut' as Easing }
    },
    duration: 2,
    loop: false
};

// Jumping animation - excited hop
export const jumpingAnimation: AnimationConfig = {
    body: {
        y: [0, -30, 0],
        scaleY: [1, 0.9, 1.1, 1],
        transition: { duration: 0.5, ease: 'easeOut' as Easing }
    },
    leftArm: {
        rotate: [0, -45, 0],
        transition: { duration: 0.5, ease: 'easeOut' as Easing }
    },
    rightArm: {
        rotate: [0, 45, 0],
        transition: { duration: 0.5, ease: 'easeOut' as Easing }
    },
    leftLeg: {
        rotate: [0, 20, 0],
        transition: { duration: 0.5, ease: 'easeOut' as Easing }
    },
    rightLeg: {
        rotate: [0, -20, 0],
        transition: { duration: 0.5, ease: 'easeOut' as Easing }
    },
    duration: 0.5,
    loop: false
};

// Idle breathing animation with occasional blink
export const idleBreathingAnimation: AnimationConfig = {
    body: {
        y: [0, -3, 0],
        transition: { duration: 2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' as Easing }
    },
    duration: 2,
    loop: true
};

// Sleep animation - curled up
export const sleepAnimation: AnimationConfig = {
    body: {
        rotate: [0, 15],
        scale: [1, 0.9],
        opacity: [1, 0.6],
        transition: { duration: 1, ease: 'easeInOut' as Easing }
    },
    duration: 1,
    loop: false
};

// Thinking animation - head tilt with hand on chin
export const thinkingAnimation: AnimationConfig = {
    head: {
        rotate: [0, 10, 10, 0],
        transition: { duration: 2, ease: 'easeInOut' as Easing }
    },
    rightArm: {
        rotate: [0, 60, 60, 0],
        transition: { duration: 2, ease: 'easeInOut' as Easing }
    },
    duration: 2,
    loop: false
};

// Animation presets map for easy access
export const animationPresets = {
    walking: walkingAnimation,
    lookAround: lookAroundAnimation,
    waving: wavingAnimation,
    dancing: dancingAnimation,
    stretching: stretchingAnimation,
    jumping: jumpingAnimation,
    idleBreathing: idleBreathingAnimation,
    sleep: sleepAnimation,
    thinking: thinkingAnimation,
} as const;

export type AnimationPresetName = keyof typeof animationPresets;
