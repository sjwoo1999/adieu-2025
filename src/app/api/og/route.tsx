import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const count = searchParams.get('count') || '1';

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(180deg, #121212 0%, #0a0a0a 100%)',
                    fontFamily: 'sans-serif',
                    position: 'relative',
                }}
            >
                {/* Background decorative elements */}
                <div
                    style={{
                        position: 'absolute',
                        width: '400px',
                        height: '400px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(255,69,0,0.15) 0%, transparent 70%)',
                    }}
                />

                {/* Fire emoji cluster */}
                <div style={{ fontSize: 80, marginBottom: 20, display: 'flex', gap: '10px' }}>
                    <span>🔥</span>
                </div>

                {/* Title */}
                <div
                    style={{
                        fontSize: 64,
                        fontWeight: 'bold',
                        marginBottom: 16,
                        background: 'linear-gradient(135deg, #FF4500 0%, #FFD700 100%)',
                        backgroundClip: 'text',
                        color: 'transparent',
                    }}
                >
                    아듀 2025
                </div>

                {/* Subtitle */}
                <div
                    style={{
                        color: '#9E9E9E',
                        fontSize: 28,
                        marginBottom: 8,
                    }}
                >
                    을사년의 짐을 태우고 2026으로
                </div>

                {/* Count info */}
                {count !== '1' && (
                    <div
                        style={{
                            color: '#FF4500',
                            fontSize: 22,
                            marginTop: 20,
                        }}
                    >
                        {count}개의 짐을 태웠습니다
                    </div>
                )}

                {/* Bottom decoration */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: 40,
                        color: '#607D8B',
                        fontSize: 18,
                    }}
                >
                    디지털 소지(燒紙) 의식
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
        }
    );
}
