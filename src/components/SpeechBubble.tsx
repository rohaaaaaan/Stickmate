import { motion, AnimatePresence } from 'framer-motion';

interface SpeechBubbleProps {
    message: string | null;
    onDismiss: () => void;
}

export function SpeechBubble({ message, onDismiss }: SpeechBubbleProps) {
    if (!message) return null;

    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 10 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    onClick={onDismiss}
                    style={{
                        position: 'absolute',
                        top: '-60px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        color: '#333',
                        padding: '8px 14px',
                        borderRadius: '12px',
                        fontSize: '14px',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        zIndex: 100,
                    }}
                >
                    {message}
                    {/* Speech bubble tail */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '-8px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: 0,
                            height: 0,
                            borderLeft: '8px solid transparent',
                            borderRight: '8px solid transparent',
                            borderTop: '8px solid rgba(255, 255, 255, 0.95)',
                        }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
