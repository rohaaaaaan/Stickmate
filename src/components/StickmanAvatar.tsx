import { useRef, useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import type { Easing } from 'framer-motion';
import { useBehavior } from '../context/BehaviorContext';
import { SpeechBubble } from './SpeechBubble';
import { ContextMenu } from './ContextMenu';
import type { BehaviorState } from '../state/stateMachine';

export const StickmanAvatar = () => {
    const { state, currentReminderMessage, poke, dismissReminder, dispatch } = useBehavior();
    const controls = useAnimation();

    // Position state for dragging within fullscreen window
    const [position, setPosition] = useState({ x: window.innerWidth - 200, y: window.innerHeight - 350 });
    const dragStartRef = useRef<{ x: number; y: number; startPos: { x: number; y: number } } | null>(null);

    // Context menu state
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

    // Animation variants per state
    const getAnimation = (behaviorState: BehaviorState) => {
        switch (behaviorState) {
            case 'idle':
                return { y: [0, -5], transition: { duration: 2, repeat: Infinity, repeatType: 'reverse' as const, ease: 'easeInOut' as Easing } };
            case 'focused':
                return { y: 0, transition: { duration: 0.5 } };
            case 'sleep':
                return { y: 0, rotate: 15, scale: 0.9, opacity: 0.6, transition: { duration: 1 } };
            case 'playful':
                return { y: [0, -20, 0], scale: [1, 1.1, 1], transition: { duration: 0.5, ease: 'easeOut' as Easing } };
            case 'reminder':
                return { y: [0, -8, 0], transition: { duration: 0.8, repeat: 2, ease: 'easeInOut' as Easing } };
            case 'annoyed':
                return { x: [-3, 3, -3, 3, 0], transition: { duration: 0.4 } };
            case 'walking':
                return { x: [0, 10, 0, -10, 0], transition: { duration: 0.8, repeat: Infinity, ease: 'easeInOut' as Easing } };
            case 'waving':
                return { rotate: [0, -5, 5, -5, 0], transition: { duration: 1.5, ease: 'easeInOut' as Easing } };
            case 'dancing':
                return { y: [0, -10, 0, -10, 0], rotate: [0, -5, 0, 5, 0], transition: { duration: 0.6, repeat: Infinity, ease: 'easeInOut' as Easing } };
            case 'stretching':
                return { scaleY: [1, 1.05, 1], y: [0, -10, 0], transition: { duration: 2, ease: 'easeInOut' as Easing } };
            case 'sitting':
                return { y: 30, scale: 0.95, transition: { duration: 0.5 } };
            case 'peeking':
                return { x: [100, 0, 0, 0, 100], transition: { duration: 3, ease: 'easeInOut' as Easing } };
            case 'entering':
                return { y: [300, -20, 0], scale: [0.5, 1.1, 1], opacity: [0, 1, 1], transition: { duration: 1.5, ease: 'easeOut' as Easing } };
            default:
                return { y: [0, -5], transition: { duration: 2, repeat: Infinity, repeatType: 'reverse' as const, ease: 'easeInOut' as Easing } };
        }
    };

    // Update animation when state changes
    useEffect(() => {
        const animation = getAnimation(state);
        controls.start(animation as any);

        // Auto-complete animations after their duration
        const durations: Record<string, number> = {
            playful: 600,
            annoyed: 500,
            waving: 1500,
            stretching: 2000,
            dancing: 5000,
            sitting: 10000,    // Sit for 10 seconds
            peeking: 3000,     // Peek for 3 seconds
            entering: 1500,    // Entry animation
        };
        const duration = durations[state];
        let timeoutId: ReturnType<typeof setTimeout> | null = null;
        let walkIntervalId: ReturnType<typeof setInterval> | null = null;

        if (duration) {
            timeoutId = setTimeout(() => dispatch({ type: 'ANIMATION_COMPLETE' }), duration);
        }

        // Walking: actually move across the screen
        if (state === 'walking') {
            const walkSpeed = 3; // pixels per frame
            const walkDirection = position.x > window.innerWidth / 2 ? -1 : 1; // Walk toward center or away

            walkIntervalId = setInterval(() => {
                setPosition(prev => {
                    const newX = prev.x + (walkSpeed * walkDirection);

                    // Stop at screen edges
                    if (newX <= 0 || newX >= window.innerWidth - 150) {
                        dispatch({ type: 'ANIMATION_COMPLETE' });
                        return prev;
                    }

                    return { ...prev, x: newX };
                });
            }, 16); // ~60fps
        }

        // Cleanup: clear timeout and interval if state changes
        return () => {
            if (timeoutId) clearTimeout(timeoutId);
            if (walkIntervalId) clearInterval(walkIntervalId);
        };
    }, [state, controls, dispatch]);

    // Neon gradient
    const glossyGradient = (
        <defs>
            <radialGradient id="headGradient" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#00ffff" />
                <stop offset="100%" stopColor="#00bfff" />
            </radialGradient>
            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00ffff" />
                <stop offset="50%" stopColor="#ff00ff" />
                <stop offset="100%" stopColor="#00ffff" />
            </linearGradient>
        </defs>
    );

    const handlePointerDown = (e: React.PointerEvent) => {
        dragStartRef.current = {
            x: e.clientX,
            y: e.clientY,
            startPos: { ...position }
        };
        window.electronAPI?.setMouseEvents(true);
        document.body.style.cursor = 'grabbing';
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent) => {
        if (!dragStartRef.current) return;
        const deltaX = e.clientX - dragStartRef.current.x;
        const deltaY = e.clientY - dragStartRef.current.y;
        setPosition({
            x: dragStartRef.current.startPos.x + deltaX,
            y: dragStartRef.current.startPos.y + deltaY,
        });
    };

    const handlePointerUp = () => {
        dragStartRef.current = null;
        document.body.style.cursor = 'grab';
    };

    const handleClick = () => {
        // Close context menu if open
        if (contextMenu) {
            setContextMenu(null);
            return;
        }
        // Allow poke from idle or focused states
        if (state === 'idle' || state === 'focused') {
            poke();
        } else if (state === 'reminder') {
            dismissReminder();
        }
    };

    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        setContextMenu({ x: e.clientX, y: e.clientY });
    };

    const closeContextMenu = () => {
        setContextMenu(null);
    };

    // Get arm paths based on state
    const getArms = () => {
        switch (state) {
            case 'annoyed':
                return (
                    <>
                        <path d="M 50 65 Q 35 75 40 90" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                        <path d="M 50 65 Q 65 75 60 90" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                    </>
                );
            case 'playful':
                return (
                    <>
                        <path d="M 50 65 Q 25 50 15 35" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                        <path d="M 50 65 Q 75 50 85 35" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                    </>
                );
            case 'reminder':
                return (
                    <>
                        <path d="M 50 65 Q 20 80 15 100" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                        <path d="M 50 65 Q 70 50 80 40" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                    </>
                );
            case 'walking':
                // Animated swinging arms using rotation
                return (
                    <>
                        <motion.g
                            style={{ transformOrigin: '50px 65px' }}
                            animate={{ rotate: [15, -15, 15] }}
                            transition={{ duration: 0.4, repeat: Infinity, ease: 'linear' }}
                        >
                            <path d="M 50 65 Q 20 80 15 100" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                        </motion.g>
                        <motion.g
                            style={{ transformOrigin: '50px 65px' }}
                            animate={{ rotate: [-15, 15, -15] }}
                            transition={{ duration: 0.4, repeat: Infinity, ease: 'linear' }}
                        >
                            <path d="M 50 65 Q 80 80 85 100" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                        </motion.g>
                    </>
                );
            default:
                return (
                    <>
                        <path d="M 50 65 Q 20 80 15 100" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                        <path d="M 50 65 Q 80 80 85 100" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                    </>
                );
        }
    };

    // Get legs based on state (animated for walking)
    const getLegs = () => {
        if (state === 'walking') {
            // Animated walking legs using rotation
            return (
                <>
                    <motion.g
                        style={{ transformOrigin: '50px 110px' }}
                        animate={{ rotate: [-12, 12, -12] }}
                        transition={{ duration: 0.4, repeat: Infinity, ease: 'linear' }}
                    >
                        <path d="M 50 110 Q 35 140 30 160" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                    </motion.g>
                    <motion.g
                        style={{ transformOrigin: '50px 110px' }}
                        animate={{ rotate: [12, -12, 12] }}
                        transition={{ duration: 0.4, repeat: Infinity, ease: 'linear' }}
                    >
                        <path d="M 50 110 Q 65 140 70 160" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                    </motion.g>
                </>
            );
        }

        // Sitting: bent legs forward
        if (state === 'sitting') {
            return (
                <>
                    {/* Left leg bent forward */}
                    <path d="M 50 110 Q 30 115 25 125 Q 30 140 45 145" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                    {/* Right leg bent forward */}
                    <path d="M 50 110 Q 70 115 75 125 Q 70 140 55 145" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                </>
            );
        }

        // Default static legs
        return (
            <>
                <path d="M 50 110 Q 35 140 30 160" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
                <path d="M 50 110 Q 65 140 70 160" stroke="url(#bodyGradient)" strokeWidth="8" strokeLinecap="round" fill="none" />
            </>
        );
    };

    // Get face elements based on state
    const getFace = () => {
        switch (state) {
            case 'sleep':
                // Sleepy eyes - horizontal lines (closed)
                return (
                    <>
                        {/* Closed eyes - horizontal lines */}
                        <path d="M 41 32 L 47 32" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
                        <path d="M 53 32 L 59 32" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
                        {/* Sleeping mouth - small o */}
                        <ellipse cx="50" cy="43" rx="3" ry="2" fill="#1a1a2e" />
                        {/* Zzz */}
                        <text x="62" y="25" fill="#00ffff" fontSize="8" fontWeight="bold">z</text>
                        <text x="68" y="20" fill="#00ffff" fontSize="10" fontWeight="bold">z</text>
                        <text x="75" y="14" fill="#00ffff" fontSize="12" fontWeight="bold">Z</text>
                    </>
                );
            case 'focused':
                // Focused eyes with glasses/specs
                return (
                    <>
                        {/* Eyes */}
                        <circle cx="44" cy="32" r="3" fill="#1a1a2e" />
                        <circle cx="56" cy="32" r="3" fill="#1a1a2e" />
                        {/* Glasses frames */}
                        <circle cx="44" cy="32" r="7" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
                        <circle cx="56" cy="32" r="7" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
                        {/* Bridge */}
                        <path d="M 51 32 L 49 32" stroke="#8b5cf6" strokeWidth="1.5" />
                        {/* Temple arms */}
                        <path d="M 37 32 L 32 30" stroke="#8b5cf6" strokeWidth="1.5" />
                        <path d="M 63 32 L 68 30" stroke="#8b5cf6" strokeWidth="1.5" />
                        {/* Focused mouth - straight line */}
                        <path d="M 46 43 L 54 43" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
                    </>
                );
            case 'playful':
                // Happy excited eyes
                return (
                    <>
                        {/* Sparkly eyes - larger */}
                        <circle cx="44" cy="32" r="4" fill="#1a1a2e" />
                        <circle cx="56" cy="32" r="4" fill="#1a1a2e" />
                        {/* Eye sparkles */}
                        <circle cx="42" cy="30" r="1" fill="white" />
                        <circle cx="54" cy="30" r="1" fill="white" />
                        {/* Big smile */}
                        <path d="M 42 42 Q 50 52 58 42" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" fill="none" />
                    </>
                );
            case 'annoyed':
                // Annoyed expression - angry eyebrows
                return (
                    <>
                        {/* Angry eyes */}
                        <circle cx="44" cy="33" r="3" fill="#1a1a2e" />
                        <circle cx="56" cy="33" r="3" fill="#1a1a2e" />
                        {/* Angry eyebrows */}
                        <path d="M 39 28 L 47 30" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
                        <path d="M 61 28 L 53 30" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" />
                        {/* Frown */}
                        <path d="M 44 45 Q 50 42 56 45" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" fill="none" />
                    </>
                );
            case 'reminder':
                // Friendly reminder face
                return (
                    <>
                        {/* Normal eyes */}
                        <circle cx="44" cy="32" r="3" fill="#1a1a2e" />
                        <circle cx="56" cy="32" r="3" fill="#1a1a2e" />
                        {/* Raised eyebrows */}
                        <path d="M 40 27 Q 44 25 48 27" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                        <path d="M 52 27 Q 56 25 60 27" stroke="#1a1a2e" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                        {/* Open mouth - speaking */}
                        <ellipse cx="50" cy="44" rx="4" ry="3" fill="#1a1a2e" />
                    </>
                );
            case 'dancing':
                // Party face!
                return (
                    <>
                        {/* Happy closed eyes - arcs */}
                        <path d="M 41 32 Q 44 29 47 32" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" fill="none" />
                        <path d="M 53 32 Q 56 29 59 32" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" fill="none" />
                        {/* Big open smile */}
                        <path d="M 42 42 Q 50 54 58 42" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" fill="none" />
                        <path d="M 44 44 L 56 44" stroke="#1a1a2e" strokeWidth="1" />
                    </>
                );
            default:
                // Default idle face
                return (
                    <>
                        {/* Normal eyes */}
                        <circle cx="44" cy="32" r="3" fill="#1a1a2e" />
                        <circle cx="56" cy="32" r="3" fill="#1a1a2e" />
                        {/* Normal smile */}
                        <path d="M 44 42 Q 50 47 56 42" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" fill="none" />
                    </>
                );
        }
    };

    // Check if sleeping horizontally
    const isHorizontal = state === 'sleep';

    return (
        <div
            style={{
                position: 'absolute',
                left: position.x,
                top: position.y,
                width: isHorizontal ? '300px' : '150px',
                height: isHorizontal ? '150px' : '300px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'grab',
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
        >
            {/* Speech bubble for reminders */}
            <SpeechBubble message={currentReminderMessage} onDismiss={dismissReminder} />

            <motion.svg
                viewBox="0 0 100 200"
                height="280"
                style={{
                    overflow: 'visible',
                    transform: isHorizontal ? 'rotate(90deg)' : 'none',
                    filter: state === 'sleep'
                        ? 'drop-shadow(0px 0px 4px rgba(0,255,255,0.4))'
                        : 'drop-shadow(0px 0px 8px rgba(0,255,255,0.8)) drop-shadow(0px 0px 15px rgba(255,0,255,0.5))',
                    pointerEvents: 'auto'
                }}
                animate={controls}
                onClick={handleClick}
                onContextMenu={handleContextMenu}
                onMouseEnter={() => window.electronAPI?.setMouseEvents(true)}
                onMouseLeave={() => window.electronAPI?.setMouseEvents(false)}
            >
                {glossyGradient}

                {/* Head */}
                <circle cx="50" cy="35" r="18" fill="url(#headGradient)" />

                {/* Dynamic face based on state */}
                {getFace()}

                {/* Body */}
                <path d="M 50 50 L 50 110" stroke="url(#bodyGradient)" strokeWidth="25" strokeLinecap="round" />

                {/* Arms - key forces remount on state change to reset animations */}
                <g key={`arms-${state}`}>
                    {getArms()}
                </g>

                {/* Legs - key forces remount on state change to reset animations */}
                <g key={`legs-${state}`}>
                    {getLegs()}
                </g>
            </motion.svg>

            {/* Context menu for animations */}
            {contextMenu && (
                <ContextMenu
                    x={contextMenu.x}
                    y={contextMenu.y}
                    onClose={closeContextMenu}
                />
            )}
        </div>
    );
};
