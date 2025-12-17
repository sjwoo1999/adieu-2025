import type { Metadata } from "next";
import { Noto_Serif_KR, Nanum_Pen_Script } from "next/font/google";
import "./globals.css";

const notoSerifKR = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

const nanumPenScript = Nanum_Pen_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-nanum-pen",
  display: "swap",
});

export const metadata: Metadata = {
  title: "아듀 2025 | 을사년의 짐을 태우고 새해로",
  description: "2025년의 후회와 무거운 짐을 디지털 불에 태우고, 2026년 붉은 말의 해를 맞이하세요.",
  keywords: ["아듀 2025", "새해", "소지", "디지털 불", "2026", "마패"],
  authors: [{ name: "Adieu 2025" }],
  openGraph: {
    title: "아듀 2025",
    description: "을사년의 짐을 태우고 2026으로",
    type: "website",
    locale: "ko_KR",
    images: ["/api/og"],
  },
  twitter: {
    card: "summary_large_image",
    title: "아듀 2025",
    description: "을사년의 짐을 태우고 2026으로",
    images: ["/api/og"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSerifKR.variable} ${nanumPenScript.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#121212" />
      </head>
      <body className="bg-bg-ritual text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
