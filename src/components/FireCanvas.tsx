'use client';

import { useEffect, useRef, useCallback } from 'react';

interface FireCanvasProps {
    isActive: boolean;
    onBurnComplete: () => void;
    onProgressUpdate?: (progress: number) => void;
    width?: number;
    height?: number;
}

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    life: number;
    maxLife: number;
    color: string;
    type: 'ember' | 'ash';
}

export default function FireCanvas({
    isActive,
    onBurnComplete,
    onProgressUpdate,
    width = 350,
    height = 450
}: FireCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const animationIdRef = useRef<number | null>(null);

    const createParticle = useCallback((x: number, y: number, type: 'ember' | 'ash' = 'ember'): Particle => {
        const isEmber = type === 'ember';
        return {
            x,
            y,
            vx: (Math.random() - 0.5) * (isEmber ? 3 : 1.5),
            vy: -Math.random() * (isEmber ? 4 : 2) - 1, // Always upward! (negative = up)
            size: Math.random() * (isEmber ? 5 : 3) + (isEmber ? 2 : 1),
            life: 1,
            maxLife: Math.random() * 80 + (isEmber ? 40 : 60),
            color: isEmber
                ? (Math.random() > 0.3 ? '#FF4500' : '#FFD700')
                : '#666666',
            type,
        };
    }, []);

    useEffect(() => {
        if (!isActive || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const burnDuration = 6000; // 6 seconds
        const startTime = Date.now();
        particlesRef.current = [];

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / burnDuration, 1);

            // Notify parent of progress
            onProgressUpdate?.(progress);

            // Clear canvas with slight trail effect
            ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
            ctx.fillRect(0, 0, width, height);

            // Calculate burn pattern (spreading from center)
            const burnRadius = progress * Math.max(width, height) * 0.8;
            const centerX = width / 2;
            const centerY = height / 2;

            // Draw the burn hole (erases content)
            ctx.save();
            ctx.globalCompositeOperation = 'destination-out';
            const burnGradient = ctx.createRadialGradient(
                centerX, centerY, 0,
                centerX, centerY, burnRadius
            );
            burnGradient.addColorStop(0, 'rgba(0,0,0,1)');
            burnGradient.addColorStop(0.6, 'rgba(0,0,0,0.9)');
            burnGradient.addColorStop(0.85, 'rgba(0,0,0,0.5)');
            burnGradient.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = burnGradient;
            ctx.fillRect(0, 0, width, height);
            ctx.restore();

            // Draw ember edge ring
            if (progress < 0.95) {
                ctx.save();
                const ringRadius = burnRadius * 0.9;

                // Outer glow
                ctx.strokeStyle = '#FF4500';
                ctx.lineWidth = 12;
                ctx.shadowColor = '#FF4500';
                ctx.shadowBlur = 30;
                ctx.globalAlpha = 0.6;
                ctx.beginPath();
                ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
                ctx.stroke();

                // Inner bright edge
                ctx.strokeStyle = '#FFD700';
                ctx.lineWidth = 4;
                ctx.shadowColor = '#FFD700';
                ctx.shadowBlur = 15;
                ctx.globalAlpha = 0.8;
                ctx.beginPath();
                ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2);
                ctx.stroke();

                ctx.restore();
            }

            // Spawn particles at burn edge
            if (progress < 0.9 && progress > 0.05) {
                const spawnCount = Math.floor(5 + progress * 8);
                for (let i = 0; i < spawnCount; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    const edgeRadius = burnRadius * (0.85 + Math.random() * 0.15);
                    const px = centerX + Math.cos(angle) * edgeRadius;
                    const py = centerY + Math.sin(angle) * edgeRadius;

                    // More embers early, more ash later
                    const type = Math.random() > progress * 0.7 ? 'ember' : 'ash';
                    particlesRef.current.push(createParticle(px, py, type));
                }
            }

            // Update and draw particles (RISING UPWARD!)
            particlesRef.current = particlesRef.current.filter(p => {
                // Update position - particles rise upward
                p.x += p.vx;
                p.y += p.vy; // vy is negative, so particles go UP

                // Accelerate upward slightly (like hot air rising)
                p.vy -= 0.03;

                // Add slight horizontal drift
                p.vx += (Math.random() - 0.5) * 0.1;

                // Decrease life
                p.life -= 1 / p.maxLife;

                if (p.life <= 0) return false;

                // Draw particle
                ctx.save();
                ctx.globalAlpha = p.life * (p.type === 'ember' ? 1 : 0.7);

                if (p.type === 'ember') {
                    // Glowing ember
                    const gradient = ctx.createRadialGradient(
                        p.x, p.y, 0,
                        p.x, p.y, p.size * p.life * 2
                    );
                    gradient.addColorStop(0, p.life > 0.5 ? p.color : '#FF6B35');
                    gradient.addColorStop(0.5, p.life > 0.5 ? '#FF6B35' : '#8B4513');
                    gradient.addColorStop(1, 'transparent');
                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * p.life * 2, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    // Ash particle (grey, fading)
                    ctx.fillStyle = p.life > 0.3 ? '#888' : '#555';
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.restore();

                return true;
            });

            if (progress < 1) {
                animationIdRef.current = requestAnimationFrame(animate);
            } else {
                // Burn complete - let remaining particles fade
                setTimeout(() => {
                    onBurnComplete();
                }, 800);
            }
        };

        animate();

        return () => {
            if (animationIdRef.current) {
                cancelAnimationFrame(animationIdRef.current);
            }
        };
    }, [isActive, width, height, onBurnComplete, onProgressUpdate, createParticle]);

    return (
        <canvas
            ref={canvasRef}
            width={width}
            height={height}
            className="absolute inset-0 pointer-events-none z-10"
            style={{ mixBlendMode: 'screen' }}
        />
    );
}
