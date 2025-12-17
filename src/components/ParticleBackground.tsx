'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

interface EmberParticle {
    id: number;
    x: number;
    delay: number;
    duration: number;
    size: number;
    opacity: number;
}

interface ParticleBackgroundProps {
    count?: number;
    className?: string;
}

export default function ParticleBackground({
    count = 15,
    className = ''
}: ParticleBackgroundProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const particles = useMemo<EmberParticle[]>(() => {
        if (!isClient) return [];
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            delay: Math.random() * 10,
            duration: 12 + Math.random() * 8,
            size: 2 + Math.random() * 3,
            opacity: 0.3 + Math.random() * 0.4,
        }));
    }, [isClient, count]);

    if (!isClient) return null;

    return (
        <div className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`}>
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${particle.x}%`,
                        bottom: '-10px',
                        width: particle.size,
                        height: particle.size,
                        background: `radial-gradient(circle, rgba(255,69,0,${particle.opacity}) 0%, rgba(255,107,53,${particle.opacity * 0.5}) 50%, transparent 100%)`,
                    }}
                    animate={{
                        y: [0, -window.innerHeight - 50],
                        opacity: [particle.opacity, particle.opacity * 0.5, 0],
                        scale: [1, 0.7, 0.4],
                        x: [0, (Math.random() - 0.5) * 50, (Math.random() - 0.5) * 80],
                    }}
                    transition={{
                        duration: particle.duration,
                        delay: particle.delay,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                />
            ))}
        </div>
    );
}
