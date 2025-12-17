'use client';

import { motion } from 'framer-motion';
import { CERTIFICATE_MESSAGES, formatDate } from '@/lib/constants';

interface CertificateProps {
    count: number;
    userName?: string;
    date?: Date;
}

export default function Certificate({
    count,
    userName = '익명',
    date = new Date()
}: CertificateProps) {
    return (
        <motion.div
            className="certificate w-full max-w-sm mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            {/* Decorative top border */}
            <div className="flex justify-center mb-4">
                <div className="w-16 h-1 bg-gradient-to-r from-transparent via-gold to-transparent rounded-full" />
            </div>

            {/* Title */}
            <h2
                className="text-xl font-bold mb-6 tracking-wide"
                style={{ color: 'var(--gold)' }}
            >
                {CERTIFICATE_MESSAGES.title}
            </h2>

            {/* Body text */}
            <div className="text-gray-300 leading-relaxed mb-6 whitespace-pre-line text-sm font-light">
                {CERTIFICATE_MESSAGES.body}
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/30" />
                <span className="text-2xl">🔥</span>
                <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/30" />
            </div>

            {/* Stats */}
            <div className="mb-6">
                <p className="text-3xl font-bold" style={{ color: 'var(--fire-orange)' }}>
                    {count}개
                </p>
                <p className="text-sm text-gray-500 mt-1">
                    의 짐을 태웠습니다
                </p>
            </div>

            {/* User info */}
            <div className="pt-4 border-t border-gray-700/50">
                <p className="text-lg font-medium text-gray-200 mb-1">
                    {userName}
                </p>
                <p className="text-sm text-gray-500">
                    {formatDate(date)}
                </p>
            </div>

            {/* Corner decorations */}
            <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-gold/40 rounded-tl" />
            <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-gold/40 rounded-tr" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-gold/40 rounded-bl" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-gold/40 rounded-br" />
        </motion.div>
    );
}
