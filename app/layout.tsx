import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "런치핏 — 오늘 점심, 그 질문을 줄여드립니다 🍱",
  description:
    "직장인을 위한 점심 구독 서비스 런치핏. 사전 신청하고 첫 주문 20% 할인 쿠폰 받기!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Gaegu:wght@700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
