import { motion, AnimatePresence } from 'framer-motion';
import { useBehavior } from '../context/BehaviorContext';

interface ContextMenuProps {
    x: number;
    y: number;
    onClose: () => void;
}

export const ContextMenu = ({ x, y, onClose }: ContextMenuProps) => {
    const { dispatch } = useBehavior();

    const menuItems = [
        { label: '👋 Wave', action: () => dispatch({ type: 'START_WAVING' }) },
        { label: '💃 Dance', action: () => dispatch({ type: 'START_DANCING' }) },
        { label: '🚶 Walk', action: () => dispatch({ type: 'START_WALKING' }) },
        { label: '🙆 Stretch', action: () => dispatch({ type: 'START_STRETCHING' }) },
        { label: '🪑 Sit', action: () => dispatch({ type: 'START_SITTING' }) },
        { label: '👀 Peek', action: () => dispatch({ type: 'START_PEEKING' }) },
        { label: '😴 Sleep', action: () => dispatch({ type: 'INACTIVITY_TIMEOUT' }) },
        { label: '🎉 Play!', action: () => dispatch({ type: 'USER_POKE' }) },
    ];

    const handleClick = (action: () => void) => {
        action();
        onClose();
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                style={{
                    position: 'fixed',
                    left: x,
                    top: y,
                    backgroundColor: 'rgba(30, 30, 50, 0.95)',
                    borderRadius: '12px',
                    padding: '8px 0',
                    boxShadow: '0 8px 32px rgba(0, 255, 255, 0.2), 0 0 0 1px rgba(0, 255, 255, 0.3)',
                    backdropFilter: 'blur(10px)',
                    zIndex: 1000,
                    minWidth: '140px',
                }}
                onClick={(e) => e.stopPropagation()}
                onMouseEnter={() => window.electronAPI?.setMouseEvents(true)}
                onMouseLeave={() => window.electronAPI?.setMouseEvents(false)}
            >
                {menuItems.map((item) => (
                    <motion.button
                        key={item.label}
                        onClick={() => handleClick(item.action)}
                        whileHover={{ backgroundColor: 'rgba(0, 255, 255, 0.2)' }}
                        whileTap={{ scale: 0.95 }}
                        style={{
                            display: 'block',
                            width: '100%',
                            padding: '10px 16px',
                            border: 'none',
                            background: 'transparent',
                            color: '#00ffff',
                            fontSize: '14px',
                            fontWeight: 500,
                            textAlign: 'left',
                            cursor: 'pointer',
                            fontFamily: 'system-ui, -apple-system, sans-serif',
                        }}
                    >
                        {item.label}
                    </motion.button>
                ))}
            </motion.div>
        </AnimatePresence>
    );
};
