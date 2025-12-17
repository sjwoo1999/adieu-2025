export const SHADOW_PROMPTS = [
    "2025년 나를 가장 힘들게 한 것은?",
    "더 이상 끌고 가지 않을 감정은?",
    "아직도 나를 벌하고 있는 실수는?",
    "2025년 나를 마비시킨 '만약에'는?",
    "용서해야 앞으로 갈 수 있는 것은?",
    "나답지 않게 받아들인 꼬리표는?",
    "2026년에는 없었으면 하는 습관은?",
    "이제는 놓아줘도 되는 관계는?",
];

export const COMPLETION_MESSAGES = [
    "2025년의 재가 하늘로 올랐습니다.",
    "을사년의 허물을 벗었습니다.",
    "이제 더 가벼운 마음으로 나아가세요.",
    "과거는 재가 되어 흩어졌습니다.",
];

export const CERTIFICATE_MESSAGES = {
    title: "🔥 정화 완료 인증서 🔥",
    body: "2025년 을사년의 짐을 내려놓고\n2026년 병오년을 맞이할 준비가\n완료되었습니다.",
};

export const MAPAE_CTA = {
    title: "이제 2026년의 권위를 받으세요",
    description: "붉은 말의 해, 당신만의 마패를 발급받으세요.",
    buttonText: "2026 마패 발급받기 →",
    url: "https://mapae-2026.vercel.app",
};

export const COLORS = {
    snakeBlue: '#607D8B',
    snakeDark: '#37474F',
    fireOrange: '#FF4500',
    fireYellow: '#FFD700',
    emberRed: '#FF6B35',
    ashGrey: '#9E9E9E',
    gold: '#CD7F32',
    bgDark: '#0a0a0a',
    bgRitual: '#121212',
};

// Utility functions
export function getRandomPrompt(): string {
    return SHADOW_PROMPTS[Math.floor(Math.random() * SHADOW_PROMPTS.length)];
}

export function getRandomCompletionMessage(): string {
    return COMPLETION_MESSAGES[Math.floor(Math.random() * COMPLETION_MESSAGES.length)];
}

export function formatDate(date: Date = new Date()): string {
    return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}
