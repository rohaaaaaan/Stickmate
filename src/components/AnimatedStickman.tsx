import { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { animationPresets } from '../animations/animationLibrary';
import type { AnimationPresetName } from '../animations/animationLibrary';

interface AnimatedStickmanProps {
    animation?: AnimationPresetName;
    size?: number;
    onAnimationComplete?: () => void;
}

export const AnimatedStickman = ({
    animation = 'idleBreathing',
    size = 280,
    onAnimationComplete
}: AnimatedStickmanProps) => {
    const bodyControls = useAnimation();
    const headControls = useAnimation();
    const leftArmControls = useAnimation();
    const rightArmControls = useAnimation();
    const leftLegControls = useAnimation();
    const rightLegControls = useAnimation();

    useEffect(() => {
        const preset = animationPresets[animation];

        // Start all part animations
        if (preset.body) bodyControls.start(preset.body as any);
        if (preset.head) headControls.start(preset.head as any);
        if (preset.leftArm) leftArmControls.start(preset.leftArm as any);
        if (preset.rightArm) rightArmControls.start(preset.rightArm as any);
        if (preset.leftLeg) leftLegControls.start(preset.leftLeg as any);
        if (preset.rightLeg) rightLegControls.start(preset.rightLeg as any);

        // Call onComplete after duration if not looping
        if (!preset.loop && onAnimationComplete) {
            const timeout = setTimeout(onAnimationComplete, preset.duration * 1000);
            return () => clearTimeout(timeout);
        }
    }, [animation, bodyControls, headControls, leftArmControls, rightArmControls, leftLegControls, rightLegControls, onAnimationComplete]);

    // Neon gradient definitions
    const gradients = (
        <defs>
            <radialGradient id="headGradientAnim" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#00ffff" />
                <stop offset="100%" stopColor="#00bfff" />
            </radialGradient>
            <linearGradient id="bodyGradientAnim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00ffff" />
                <stop offset="50%" stopColor="#ff00ff" />
                <stop offset="100%" stopColor="#00ffff" />
            </linearGradient>
        </defs>
    );

    return (
        <motion.svg
            viewBox="0 0 100 200"
            height={size}
            style={{
                overflow: 'visible',
                filter: 'drop-shadow(0px 0px 8px rgba(0,255,255,0.8)) drop-shadow(0px 0px 15px rgba(255,0,255,0.5))'
            }}
            animate={bodyControls}
        >
            {gradients}

            {/* Head - animated separately */}
            <motion.g animate={headControls} style={{ transformOrigin: '50px 35px' }}>
                <circle cx="50" cy="35" r="18" fill="url(#headGradientAnim)" />
                {/* Eyes */}
                <circle cx="44" cy="32" r="3" fill="#1a1a2e" />
                <circle cx="56" cy="32" r="3" fill="#1a1a2e" />
                {/* Mouth */}
                <path d="M 44 42 Q 50 47 56 42" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" fill="none" />
            </motion.g>

            {/* Body */}
            <path d="M 50 50 L 50 110" stroke="url(#bodyGradientAnim)" strokeWidth="10" strokeLinecap="round" />

            {/* Left Arm - animated */}
            <motion.path
                d="M 50 65 Q 20 80 15 100"
                stroke="url(#bodyGradientAnim)"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                animate={leftArmControls}
                style={{ transformOrigin: '50px 65px' }}
            />

            {/* Right Arm - animated */}
            <motion.path
                d="M 50 65 Q 80 80 85 100"
                stroke="url(#bodyGradientAnim)"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                animate={rightArmControls}
                style={{ transformOrigin: '50px 65px' }}
            />

            {/* Left Leg - animated */}
            <motion.path
                d="M 50 110 Q 35 140 30 160"
                stroke="url(#bodyGradientAnim)"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                animate={leftLegControls}
                style={{ transformOrigin: '50px 110px' }}
            />

            {/* Right Leg - animated */}
            <motion.path
                d="M 50 110 Q 65 140 70 160"
                stroke="url(#bodyGradientAnim)"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                animate={rightLegControls}
                style={{ transformOrigin: '50px 110px' }}
            />
        </motion.svg>
    );
};
