# 아듀 2025 (Adieu 2025) 🔥

2025년의 후회와 무거운 짐을 디지털 불에 태우고, 2026년 붉은 말의 해를 맞이하세요.

한국의 소지(燒紙) 의식을 디지털로 재현한 연말 정화 웹앱입니다.

![Landing Page](./docs/landing.png)

## ✨ 주요 기능

- **후회 작성**: 2025년에 남기고 싶은 것들을 최대 5개까지 작성
- **불 태우기**: 길게 눌러서 디지털 불로 태우는 카타르시스 경험
- **불멍 명상**: 태운 후 15초간의 명상 시간
- **정화 인증서**: 완료 후 공유 가능한 인증서 발급
- **마패 연결**: 2026 마패 발급 서비스로 연결

## 🎨 문화적 배경

소지(燒紙)는 한국의 전통 의식으로, 종이를 태워 하늘로 기도를 보내는 풍습입니다.

> ⚠️ **중요**: 재(ash)는 반드시 **위로 올라가야** 합니다 (성공의 징조). 아래로 떨어지면 안 좋은 징조입니다.

## 🚀 시작하기

### 요구사항

- Node.js 18.x 이상
- npm 또는 yarn

### 설치

```bash
# 저장소 클론
git clone https://github.com/your-username/adieu-2025.git
cd adieu-2025

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

http://localhost:3000 에서 앱을 확인하세요.

### 포트 변경

```bash
npm run dev -- -p 3001
```

## 📁 프로젝트 구조

```
src/
├── app/
│   ├── page.tsx           # 랜딩 페이지
│   ├── write/page.tsx     # 후회 작성
│   ├── burn/page.tsx      # 불 태우기 (핵심!)
│   ├── complete/page.tsx  # 정화 완료
│   └── api/og/route.tsx   # OG 이미지 생성
├── components/
│   ├── FireCanvas.tsx     # Canvas 불 효과
│   ├── BurnButton.tsx     # 길게 누르기 버튼
│   ├── BulmungScreen.tsx  # 불멍 화면
│   ├── PaperCard.tsx      # 종이 카드
│   └── Certificate.tsx    # 인증서
└── lib/
    ├── constants.ts       # 프롬프트, 메시지
    └── audio.ts           # 오디오 관리
```

## 🔊 오디오 파일

`public/sounds/` 폴더에 다음 파일이 필요합니다:

| 파일명 | 설명 | 소스 |
|--------|------|------|
| `fire-crackle.mp3` | 불 타는 소리 (루프) | [Freesound](https://freesound.org/search/?q=fire+crackle) |
| `whoosh.mp3` | 불 붙는 소리 | [Freesound](https://freesound.org/search/?q=fire+whoosh) |

## 🛠️ 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Fire Effect**: HTML5 Canvas

## 📱 반응형 디자인

모바일과 데스크톱 모두 지원합니다. 터치 이벤트와 햅틱 피드백이 구현되어 있습니다.

## 🔗 관련 서비스

- [2026 마패 발급](https://mapae-2026.vercel.app) - 붉은 말의 해 마패 발급 서비스

## 📄 라이선스

MIT License

---

**아듀, 2025. 안녕, 2026!** 🐴
