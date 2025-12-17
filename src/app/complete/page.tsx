'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Certificate from '@/components/Certificate';
import MaPaeLink from '@/components/MaPaeLink';
import ParticleBackground from '@/components/ParticleBackground';
import { getRandomCompletionMessage } from '@/lib/constants';

export default function CompletePage() {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState('');
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);

        // Get count from sessionStorage
        const storedCount = sessionStorage.getItem('adieu-count');
        if (storedCount) {
            setCount(parseInt(storedCount, 10));
            sessionStorage.removeItem('adieu-count');
        } else {
            // Default to 1 if no count found
            setCount(1);
        }

        // Get random completion message
        setMessage(getRandomCompletionMessage());
    }, []);

    const handleShare = async () => {
        const shareData = {
            title: '아듀 2025 - 정화 완료',
            text: `2025년의 ${count}개의 짐을 태우고 2026으로 나아갑니다! 🔥`,
            url: window.location.origin,
        };

        if (typeof navigator !== 'undefined' && navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                // User cancelled or share failed
                console.log('Share cancelled');
            }
        } else {
            // Fallback: copy to clipboard
            try {
                await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
                alert('클립보드에 복사되었습니다!');
            } catch {
                alert('공유하기를 지원하지 않는 브라우저입니다.');
            }
        }
    };

    if (!isClient) {
        return (
            <div className="min-h-[100dvh] flex items-center justify-center bg-bg-ritual">
                <div className="text-snake-blue animate-pulse">로딩 중...</div>
            </div>
        );
    }

    return (
        <main className="min-h-[100dvh] flex flex-col items-center px-6 py-12 relative overflow-hidden">
            {/* Golden glow background particles */}
            <ParticleBackground count={12} />

            {/* Subtle golden radial gradient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at center top, rgba(205,127,50,0.1) 0%, transparent 50%)',
                }}
            />

            {/* Content */}
            <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center">
                {/* Title animation */}
                <motion.div
                    className="text-center mb-8"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <motion.h1
                        className="text-4xl font-bold mb-4"
                        style={{
                            fontFamily: 'var(--font-noto-serif), serif',
                            color: 'var(--gold)',
                        }}
                        animate={{
                            textShadow: [
                                '0 0 20px rgba(205,127,50,0.3)',
                                '0 0 40px rgba(205,127,50,0.5)',
                                '0 0 20px rgba(205,127,50,0.3)',
                            ]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        정화 완료
                    </motion.h1>

                    <motion.p
                        className="text-gray-300"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        {message}
                    </motion.p>
                </motion.div>

                {/* Certificate */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    <Certificate count={count} />
                </motion.div>

                {/* Share buttons */}
                <motion.div
                    className="mt-6 flex gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <motion.button
                        onClick={handleShare}
                        className="px-6 py-3 rounded-xl bg-gray-800/80 border border-gray-700/50
                       text-gray-200 hover:bg-gray-700/80 transition-colors
                       flex items-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span>📤</span>
                        공유하기
                    </motion.button>
                </motion.div>

                {/* Divider */}
                <motion.div
                    className="w-full my-8 flex items-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gray-700/50" />
                    <span className="px-4 text-gray-600">✦</span>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gray-700/50" />
                </motion.div>

                {/* MaPae CTA */}
                <MaPaeLink className="w-full" />

                {/* Back to start */}
                <motion.a
                    href="/"
                    className="mt-8 text-sm text-gray-500 hover:text-gray-400 transition-colors"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    처음으로 돌아가기
                </motion.a>
            </div>
        </main>
    );
}
