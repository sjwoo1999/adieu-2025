'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import PromptSuggestions from '@/components/PromptSuggestions';
import PaperCard from '@/components/PaperCard';

const MAX_ITEMS = 5;
const MAX_LENGTH = 200;

export default function WritePage() {
    const router = useRouter();
    const [items, setItems] = useState<string[]>([]);
    const [currentText, setCurrentText] = useState('');
    const [error, setError] = useState('');

    const handleAddItem = () => {
        const trimmed = currentText.trim();
        if (!trimmed) {
            setError('내용을 입력해주세요.');
            return;
        }
        if (items.length >= MAX_ITEMS) {
            setError(`최대 ${MAX_ITEMS}개까지만 추가할 수 있습니다.`);
            return;
        }

        setItems([...items, trimmed]);
        setCurrentText('');
        setError('');
    };

    const handleRemoveItem = (index: number) => {
        setItems(items.filter((_, i) => i !== index));
    };

    const handleProceed = () => {
        if (items.length === 0) {
            setError('태울 내용을 최소 1개 추가해주세요.');
            return;
        }

        // Store items in sessionStorage for the burn page
        sessionStorage.setItem('adieu-items', JSON.stringify(items));
        router.push('/burn');
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleAddItem();
        }
    };

    return (
        <main className="min-h-[100dvh] flex flex-col px-6 py-8 max-w-lg mx-auto">
            {/* Header */}
            <div className="mb-8">
                <motion.p
                    className="text-sm text-snake-blue mb-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    {items.length}/{MAX_ITEMS}개 작성됨
                </motion.p>
                <motion.h1
                    className="text-2xl font-bold mb-4"
                    style={{ fontFamily: 'var(--font-noto-serif), serif' }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    2025년에 보내버릴 것
                </motion.h1>

                {/* Rotating prompts */}
                <PromptSuggestions />
            </div>

            {/* Input area */}
            <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <div className="relative">
                    <textarea
                        value={currentText}
                        onChange={(e) => {
                            setCurrentText(e.target.value);
                            setError('');
                        }}
                        onKeyDown={handleKeyDown}
                        placeholder="여기에 적으세요... (구체적일수록 시원합니다)"
                        maxLength={MAX_LENGTH}
                        rows={4}
                        className="w-full p-4 rounded-xl bg-gray-900/80 border border-gray-700/50 
                       text-white placeholder-gray-500 resize-none
                       focus:outline-none focus:border-fire-orange/50 focus:ring-1 focus:ring-fire-orange/30
                       transition-all duration-200"
                        style={{ fontFamily: 'var(--font-nanum-pen), cursive', fontSize: '1.1rem' }}
                    />
                    <div className="absolute bottom-3 right-3 text-xs text-gray-500">
                        {currentText.length}/{MAX_LENGTH}
                    </div>
                </div>

                {/* Error message */}
                <AnimatePresence>
                    {error && (
                        <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-red-400 text-sm mt-2"
                        >
                            {error}
                        </motion.p>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Add button */}
            <motion.button
                onClick={handleAddItem}
                disabled={items.length >= MAX_ITEMS || !currentText.trim()}
                className="btn-secondary w-full mb-8 disabled:opacity-40 disabled:cursor-not-allowed"
                whileHover={{ scale: items.length < MAX_ITEMS && currentText.trim() ? 1.02 : 1 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                + 추가하기
            </motion.button>

            {/* List of items */}
            <div className="flex-1 space-y-3 mb-8 overflow-y-auto">
                <AnimatePresence>
                    {items.map((item, index) => (
                        <motion.div
                            key={`${index}-${item.slice(0, 10)}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="relative group"
                        >
                            <div className="p-4 rounded-xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 
                              border border-gray-700/30">
                                <p
                                    className="text-gray-200 pr-8 text-sm leading-relaxed"
                                    style={{ fontFamily: 'var(--font-nanum-pen), cursive' }}
                                >
                                    {item}
                                </p>
                                <button
                                    onClick={() => handleRemoveItem(index)}
                                    className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gray-700/50
                             text-gray-400 hover:text-red-400 hover:bg-red-500/20
                             transition-colors flex items-center justify-center text-sm"
                                    aria-label="삭제"
                                >
                                    ✕
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {items.length === 0 && (
                    <motion.p
                        className="text-center text-gray-600 py-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                    >
                        아직 추가된 항목이 없습니다
                    </motion.p>
                )}
            </div>

            {/* Proceed button */}
            <motion.div
                className="sticky bottom-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <button
                    onClick={handleProceed}
                    disabled={items.length === 0}
                    className="btn-primary w-full text-lg py-4 disabled:opacity-40 disabled:cursor-not-allowed
                     disabled:transform-none disabled:shadow-none"
                >
                    {items.length > 0
                        ? `${items.length}개 태우러 가기 🔥`
                        : '태울 내용을 추가해주세요'}
                </button>
            </motion.div>
        </main>
    );
}
