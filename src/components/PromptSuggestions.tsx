'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SHADOW_PROMPTS } from '@/lib/constants';

export default function PromptSuggestions() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Start with a random prompt
        setCurrentIndex(Math.floor(Math.random() * SHADOW_PROMPTS.length));
    }, []);

    useEffect(() => {
        if (!isClient) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % SHADOW_PROMPTS.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [isClient]);

    if (!isClient) {
        return (
            <div className="h-8 overflow-hidden text-center">
                <p className="text-sm text-snake-blue/60 italic">
                    💭 {SHADOW_PROMPTS[0]}
                </p>
            </div>
        );
    }

    return (
        <div className="h-8 overflow-hidden text-center">
            <AnimatePresence mode="wait">
                <motion.p
                    key={currentIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 0.7 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="text-sm italic"
                    style={{ color: 'var(--snake-blue)' }}
                >
                    💭 {SHADOW_PROMPTS[currentIndex]}
                </motion.p>
            </AnimatePresence>
        </div>
    );
}
