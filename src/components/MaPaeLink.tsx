'use client';

import { motion } from 'framer-motion';
import { MAPAE_CTA } from '@/lib/constants';

interface MaPaeLinkProps {
    className?: string;
}

export default function MaPaeLink({ className = '' }: MaPaeLinkProps) {
    return (
        <motion.div
            className={`mt-8 p-6 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/50 border border-gray-700/50 ${className}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
        >
            {/* Horse emoji decoration */}
            <div className="text-4xl mb-4">🐴</div>

            <h3 className="text-lg font-semibold text-gray-100 mb-2">
                {MAPAE_CTA.title}
            </h3>

            <p className="text-sm text-gray-400 mb-6">
                {MAPAE_CTA.description}
            </p>

            <motion.a
                href={MAPAE_CTA.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium
                   bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400
                   transition-all duration-300 shadow-lg shadow-red-500/20 hover:shadow-red-500/30"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                {MAPAE_CTA.buttonText}
            </motion.a>
        </motion.div>
    );
}
