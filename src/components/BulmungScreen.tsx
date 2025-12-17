'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BulmungScreenProps {
    onComplete: () => void;
    duration?: number; // milliseconds before button appears
}

interface Ember {
    id: number;
    x: number;
    delay: number;
    duration: number;
    size: number;
}

export default function BulmungScreen({
    onComplete,
    duration = 15000
}: BulmungScreenProps) {
    const [showButton, setShowButton] = useState(false);
    const [isClient, setIsClient] = useState(false);

    // Generate embers on client only to avoid hydration mismatch
    const embers = useMemo<Ember[]>(() => {
        if (!isClient) return [];
        return Array.from({ length: 25 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            delay: Math.random() * 8,
            duration: 8 + Math.random() * 6,
            size: 2 + Math.random() * 4,
        }));
    }, [isClient]);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        // Show button after duration
        const timer = setTimeout(() => setShowButton(true), duration);
        return () => clearTimeout(timer);
    }, [duration]);

    return (
        <div className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden z-50">
            {/* Floating embers rising upward */}
            {embers.map((ember) => (
                <motion.div
                    key={ember.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${ember.x}%`,
                        bottom: '-20px',
                        width: ember.size,
                        height: ember.size,
                        background: `radial-gradient(circle, #FF4500 0%, #8B4513 70%, transparent 100%)`,
                    }}
                    animate={{
                        y: [0, -window.innerHeight - 100],
                        opacity: [0.9, 0.6, 0.3, 0],
                        scale: [1, 0.8, 0.5],
                    }}
                    transition={{
                        duration: ember.duration,
                        delay: ember.delay,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                />
            ))}

            {/* Center fading glow (remnant of fire) */}
            <motion.div
                className="absolute w-80 h-80 rounded-full pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(255,69,0,0.2) 0%, rgba(255,107,53,0.1) 30%, transparent 70%)',
                }}
                initial={{ opacity: 0.6, scale: 1.2 }}
                animate={{ opacity: 0.05, scale: 0.8 }}
                transition={{ duration: 12, ease: 'easeOut' }}
            />

            {/* Subtle message (appears after a few seconds) */}
            <motion.p
                className="absolute text-gray-600 text-sm tracking-wider"
                style={{ top: '30%' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 5, duration: 3 }}
            >
                숨을 고르세요
            </motion.p>

            {/* Button appears after meditation period */}
            <AnimatePresence>
                {showButton && (
                    <motion.button
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 2.5, ease: 'easeOut' }}
                        onClick={onComplete}
                        className="px-8 py-4 text-lg text-amber-100/90 border border-amber-500/40 rounded-xl
                       hover:bg-amber-500/10 hover:border-amber-500/60 transition-all duration-300
                       backdrop-blur-sm"
                        style={{
                            background: 'rgba(255, 69, 0, 0.05)',
                        }}
                    >
                        2026으로 나아가기
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}
