'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ParticleBackground from '@/components/ParticleBackground';

export default function LandingPage() {
  const [isClient, setIsClient] = useState(false);
  const [burnCount, setBurnCount] = useState(0);

  useEffect(() => {
    setIsClient(true);
    // Simulated count - in production, this would come from an API
    const storedCount = localStorage.getItem('adieu-total-burns');
    if (storedCount) {
      setBurnCount(parseInt(storedCount, 10));
    } else {
      // Start with a baseline count
      setBurnCount(Math.floor(Math.random() * 1000) + 2024);
    }
  }, []);

  // Paper preview animation values
  const paperGlow = useMemo(() => ({
    animate: {
      boxShadow: [
        '0 0 20px rgba(255,69,0,0.2)',
        '0 0 40px rgba(255,69,0,0.4)',
        '0 0 20px rgba(255,69,0,0.2)',
      ],
    },
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  }), []);

  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background particles */}
      <ParticleBackground count={20} />

      {/* Content container */}
      <div className="relative z-10 text-center max-w-md mx-auto">
        {/* Title */}
        <motion.h1
          className="text-5xl sm:text-6xl font-bold mb-6 font-ritual"
          style={{
            fontFamily: 'var(--font-noto-serif), serif',
            background: 'linear-gradient(135deg, #FF4500 0%, #FFD700 50%, #FF6B35 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          아듀, 2025
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          className="space-y-2 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <p className="text-lg text-gray-300">
            을사년(뱀의 해)의 무거운 짐을 내려놓으세요.
          </p>
          <p className="text-gray-400">
            태우고, 놓아주고, 2026으로 나아가세요.
          </p>
        </motion.div>

        {/* Paper preview */}
        <motion.div
          className="relative w-48 h-32 mx-auto mb-10 rounded-sm"
          style={{
            background: 'linear-gradient(135deg, #FFF8E7 0%, #F5E6D3 100%)',
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            ...paperGlow.animate
          }}
          transition={{
            opacity: { delay: 0.5, duration: 0.6 },
            scale: { delay: 0.5, duration: 0.6 },
            boxShadow: paperGlow.transition
          }}
        >
          {/* Paper lines decoration */}
          <div className="absolute inset-x-4 top-3 border-b border-gray-400/20" />
          <div className="absolute inset-x-4 top-6 border-b border-gray-400/10" />

          {/* Placeholder text */}
          <div className="absolute inset-4 flex items-center justify-center">
            <p
              className="text-gray-500/60 text-sm italic"
              style={{ fontFamily: 'var(--font-nanum-pen), cursive' }}
            >
              여기에 적으세요...
            </p>
          </div>

          {/* Fire edge effect at bottom */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-8"
            style={{
              background: 'linear-gradient(to top, rgba(255,69,0,0.3), transparent)',
            }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Link href="/write">
            <motion.button
              className="btn-primary text-lg px-10 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              시작하기
            </motion.button>
          </Link>
        </motion.div>

        {/* Counter */}
        {isClient && (
          <motion.p
            className="mt-8 text-sm text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            지금까지 <span className="text-fire-orange font-medium">{burnCount.toLocaleString()}</span>개의 후회가 하늘로 올랐습니다
          </motion.p>
        )}
      </div>

      {/* Decorative fire emoji at bottom */}
      <motion.div
        className="absolute bottom-8 text-3xl opacity-60"
        animate={{
          y: [0, -5, 0],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🔥
      </motion.div>
    </main>
  );
}
