'use client';

import { motion } from 'framer-motion';

interface PaperCardProps {
    text: string;
    isBurning?: boolean;
    burnProgress?: number;
    className?: string;
}

export default function PaperCard({
    text,
    isBurning = false,
    burnProgress = 0,
    className = ''
}: PaperCardProps) {
    return (
        <motion.div
            className={`relative w-[320px] sm:w-[350px] min-h-[200px] max-h-[350px] p-6 rounded-sm overflow-hidden ${className}`}
            style={{
                background: 'linear-gradient(135deg, #FFF8E7 0%, #F5E6D3 100%)',
                boxShadow: isBurning
                    ? `0 0 ${30 + burnProgress * 50}px rgba(255, 69, 0, ${0.3 + burnProgress * 0.5})`
                    : '0 4px 20px rgba(0,0,0,0.3)',
            }}
            animate={isBurning ? {
                rotateX: [0, -3, 0],
                rotateY: [0, 2, -2, 0],
                scale: [1, 1.01, 0.99, 1],
            } : {}}
            transition={{ duration: 0.5, repeat: isBurning ? Infinity : 0 }}
        >
            {/* Paper texture overlay */}
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Decorative lines */}
            <div className="absolute inset-x-6 top-4 border-b border-gray-300/30" />
            <div className="absolute inset-x-6 top-10 border-b border-gray-300/20" />

            {/* Text content */}
            <p
                className="relative text-lg sm:text-xl text-gray-800 leading-relaxed break-words pt-8"
                style={{
                    fontFamily: "'Nanum Pen Script', cursive",
                    opacity: 1 - burnProgress * 0.8,
                    filter: isBurning ? `blur(${burnProgress * 2}px)` : 'none',
                    transition: 'opacity 0.3s, filter 0.3s',
                }}
            >
                {text}
            </p>

            {/* Ember glow at edges when burning */}
            {isBurning && (
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: burnProgress }}
                    style={{
                        boxShadow: `inset 0 0 ${burnProgress * 100}px rgba(255, 69, 0, ${burnProgress})`,
                        borderRadius: '4px',
                    }}
                />
            )}

            {/* Burning edge effect */}
            {isBurning && burnProgress > 0.2 && (
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: `radial-gradient(ellipse at center, transparent ${(1 - burnProgress) * 100}%, rgba(0,0,0,0.8) ${(1 - burnProgress) * 100 + 20}%)`,
                    }}
                />
            )}
        </motion.div>
    );
}
