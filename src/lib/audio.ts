type SoundName = 'crackle' | 'whoosh';

class AudioManager {
    private sounds: Map<string, HTMLAudioElement> = new Map();
    private enabled = true;
    private initialized = false;

    constructor() {
        if (typeof window !== 'undefined') {
            this.preload();
        }
    }

    private preload() {
        if (this.initialized) return;
        this.initialized = true;

        const soundFiles: { name: SoundName; path: string; loop: boolean }[] = [
            { name: 'crackle', path: '/sounds/fire-crackle.mp3', loop: true },
            { name: 'whoosh', path: '/sounds/whoosh.mp3', loop: false },
        ];

        soundFiles.forEach(({ name, path, loop }) => {
            try {
                const audio = new Audio(path);
                audio.preload = 'auto';
                audio.loop = loop;
                audio.volume = 0.5;
                this.sounds.set(name, audio);
            } catch (error) {
                console.warn(`Failed to load sound: ${name}`, error);
            }
        });
    }

    setEnabled(enabled: boolean) {
        this.enabled = enabled;
        if (!enabled) {
            this.stopAll();
        }
    }

    play(name: SoundName) {
        if (!this.enabled) return;
        const audio = this.sounds.get(name);
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(() => {
                // Silently fail - audio might be blocked by browser
            });
        }
    }

    stop(name: SoundName) {
        const audio = this.sounds.get(name);
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }
    }

    stopAll() {
        this.sounds.forEach((audio) => {
            audio.pause();
            audio.currentTime = 0;
        });
    }

    fadeOut(name: SoundName, duration = 2000) {
        const audio = this.sounds.get(name);
        if (!audio) return;

        const startVolume = audio.volume;
        const steps = 20;
        const stepDuration = duration / steps;
        let step = 0;

        const fade = setInterval(() => {
            step++;
            audio.volume = Math.max(0, startVolume * (1 - step / steps));
            if (step >= steps) {
                clearInterval(fade);
                audio.pause();
                audio.volume = startVolume;
            }
        }, stepDuration);
    }
}

let audioManager: AudioManager | null = null;

export function getAudioManager(): AudioManager {
    if (typeof window === 'undefined') {
        // Return a no-op manager for SSR
        return {
            play: () => { },
            stop: () => { },
            stopAll: () => { },
            fadeOut: () => { },
            setEnabled: () => { },
        } as unknown as AudioManager;
    }
    if (!audioManager) {
        audioManager = new AudioManager();
    }
    return audioManager;
}
