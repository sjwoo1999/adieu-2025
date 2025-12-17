'use client';

import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

interface BurnButtonProps {
    onBurnStart: () => void;
    holdDuration?: number; // milliseconds to hold
    disabled?: boolean;
}

export default function BurnButton({
    onBurnStart,
    holdDuration = 1500,
    disabled = false
}: BurnButtonProps) {
    const [progress, setProgress] = useState(0);
    const [isHolding, setIsHolding] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const startTimeRef = useRef<number>(0);
    const hasTriggeredRef = useRef(false);

    const clearHoldInterval = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    const startHold = useCallback(() => {
        if (disabled || hasTriggeredRef.current) return;

        setIsHolding(true);
        startTimeRef.current = Date.now();

        intervalRef.current = setInterval(() => {
            const elapsed = Date.now() - startTimeRef.current;
            const newProgress = Math.min(elapsed / holdDuration, 1);
            setProgress(newProgress);

            if (newProgress >= 1 && !hasTriggeredRef.current) {
                hasTriggeredRef.current = true;
                clearHoldInterval();

                // Trigger haptic feedback
                if (typeof navigator !== 'undefined' && navigator.vibrate) {
                    navigator.vibrate([100, 50, 100]);
                }

                onBurnStart();
            }
        }, 16);
    }, [holdDuration, onBurnStart, disabled, clearHoldInterval]);

    const endHold = useCallback(() => {
        if (hasTriggeredRef.current) return;

        setIsHolding(false);
        setProgress(0);
        clearHoldInterval();
    }, [clearHoldInterval]);

    const circumference = 2 * Math.PI * 44;

    return (
        <motion.button
            className={`relative w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-lg
                  ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                  ${isHolding ? 'scale-95' : ''}`}
            style={{
                background: 'linear-gradient(135deg, #FF4500 0%, #FF6B35 50%, #CD3700 100%)',
                boxShadow: isHolding
                    ? `0 0 ${20 + progress * 40}px rgba(255, 69, 0, ${0.5 + progress * 0.4})`
                    : '0 4px 20px rgba(255, 69, 0, 0.4)',
                transition: 'box-shadow 0.2s, transform 0.1s',
            }}
            onMouseDown={startHold}
            onMouseUp={endHold}
            onMouseLeave={endHold}
            onTouchStart={(e) => {
                e.preventDefault();
                startHold();
            }}
            onTouchEnd={(e) => {
                e.preventDefault();
                endHold();
            }}
            onTouchCancel={endHold}
            whileHover={!disabled ? { scale: 1.05 } : {}}
            disabled={disabled}
            aria-label="길게 눌러서 태우기"
        >
            {/* Progress ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 96 96">
                {/* Background ring */}
                <circle
                    cx="48"
                    cy="48"
                    r="44"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="4"
                />
                {/* Progress ring */}
                <circle
                    cx="48"
                    cy="48"
                    r="44"
                    fill="none"
                    stroke="white"
                    strokeWidth="4"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - progress)}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.05s linear' }}
                />
            </svg>

            {/* Icon/text */}
            <span className="z-10 text-2xl">
                {isHolding ? '🔥' : '태우기'}
            </span>

            {/* Pulse animation when holding */}
            {isHolding && (
                <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,69,0,0.4) 0%, transparent 70%)',
                    }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                />
            )}
        </motion.button>
    );
}
