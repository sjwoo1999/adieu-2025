'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import PaperCard from '@/components/PaperCard';
import FireCanvas from '@/components/FireCanvas';
import BurnButton from '@/components/BurnButton';
import BulmungScreen from '@/components/BulmungScreen';
import { getAudioManager } from '@/lib/audio';

type Phase = 'loading' | 'ready' | 'burning' | 'bulmung';

export default function BurnPage() {
    const router = useRouter();
    const [phase, setPhase] = useState<Phase>('loading');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [items, setItems] = useState<string[]>([]);
    const [burnProgress, setBurnProgress] = useState(0);

    useEffect(() => {
        // Get items from sessionStorage
        const stored = sessionStorage.getItem('adieu-items');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    setItems(parsed);
                    setPhase('ready');
                } else {
                    router.push('/write');
                }
            } catch {
                router.push('/write');
            }
        } else {
            router.push('/write');
        }
    }, [router]);

    const handleBurnStart = useCallback(() => {
        setPhase('burning');
        setBurnProgress(0);

        // Play sounds
        const audio = getAudioManager();
        audio.play('whoosh');
        setTimeout(() => audio.play('crackle'), 300);

        // Haptic feedback pattern during burn
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            // Gentle continuous vibration pattern
            const pattern = Array(15).fill([30, 100]).flat();
            navigator.vibrate(pattern);
        }
    }, []);

    const handleProgressUpdate = useCallback((progress: number) => {
        setBurnProgress(progress);
    }, []);

    const handleBurnComplete = useCallback(() => {
        const audio = getAudioManager();
        audio.fadeOut('crackle', 1500);

        // Stop vibration
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(0);
        }

        if (currentIndex < items.length - 1) {
            // More items to burn
            setTimeout(() => {
                setCurrentIndex(prev => prev + 1);
                setPhase('ready');
                setBurnProgress(0);
            }, 500);
        } else {
            // All items burned, enter bulmung (meditation)
            setPhase('bulmung');
        }
    }, [currentIndex, items.length]);

    const handleBulmungComplete = useCallback(() => {
        // Clean up and store completion data
        sessionStorage.removeItem('adieu-items');
        sessionStorage.setItem('adieu-count', items.length.toString());

        // Update total burns counter
        const totalBurns = parseInt(localStorage.getItem('adieu-total-burns') || '2024', 10);
        localStorage.setItem('adieu-total-burns', (totalBurns + items.length).toString());

        router.push('/complete');
    }, [items.length, router]);

    // Loading state
    if (phase === 'loading' || items.length === 0) {
        return (
            <div className="min-h-[100dvh] flex items-center justify-center bg-bg-ritual">
                <motion.div
                    className="text-snake-blue"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    로딩 중...
                </motion.div>
            </div>
        );
    }

    // Bulmung meditation screen
    if (phase === 'bulmung') {
        return <BulmungScreen onComplete={handleBulmungComplete} duration={15000} />;
    }

    return (
        <main className="min-h-[100dvh] flex flex-col items-center justify-center p-6 bg-bg-ritual relative overflow-hidden">
            {/* Subtle background gradient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: phase === 'burning'
                        ? `radial-gradient(circle at center, rgba(255,69,0,${0.1 + burnProgress * 0.15}) 0%, transparent 70%)`
                        : 'none',
                    transition: 'background 0.5s ease',
                }}
            />

            {/* Progress indicator */}
            <motion.div
                className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-3"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <span className="text-snake-blue text-sm">
                    {currentIndex + 1} / {items.length}
                </span>

                {/* Progress dots */}
                <div className="flex gap-1.5">
                    {items.map((_, i) => (
                        <motion.div
                            key={i}
                            className="w-2 h-2 rounded-full"
                            style={{
                                background: i < currentIndex
                                    ? 'var(--fire-orange)'
                                    : i === currentIndex
                                        ? 'var(--fire-yellow)'
                                        : 'var(--snake-dark)',
                            }}
                            animate={i === currentIndex ? { scale: [1, 1.2, 1] } : {}}
                            transition={{ duration: 1, repeat: Infinity }}
                        />
                    ))}
                </div>
            </motion.div>

            {/* Paper with fire effect */}
            <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <PaperCard
                    text={items[currentIndex]}
                    isBurning={phase === 'burning'}
                    burnProgress={burnProgress}
                />

                {phase === 'burning' && (
                    <FireCanvas
                        isActive={true}
                        onBurnComplete={handleBurnComplete}
                        onProgressUpdate={handleProgressUpdate}
                        width={350}
                        height={400}
                    />
                )}
            </motion.div>

            {/* Burn button and instruction */}
            {phase === 'ready' && (
                <motion.div
                    className="mt-12 flex flex-col items-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <p className="text-snake-blue text-sm">
                        꾹 눌러서 태우세요
                    </p>
                    <BurnButton
                        onBurnStart={handleBurnStart}
                        holdDuration={1500}
                    />
                </motion.div>
            )}

            {/* Burning status */}
            {phase === 'burning' && (
                <motion.div
                    className="mt-12 flex flex-col items-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <motion.p
                        className="text-fire-orange text-lg font-medium"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                    >
                        태우는 중... 🔥
                    </motion.p>

                    {/* Progress bar */}
                    <div className="w-48 h-1 bg-gray-800 rounded-full mt-4 overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-fire-orange to-fire-yellow"
                            style={{ width: `${burnProgress * 100}%` }}
                        />
                    </div>
                </motion.div>
            )}
        </main>
    );
}
