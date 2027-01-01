import { origin } from "@/lib/site";
import PortfolioMotion from "@/components/PortfolioMotion";
import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import "./mobile.css";
import "./theme.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "우영찬 Youngchan Woo — Dev Log", template: "%s | Youngchan Woo" },
  description: "AI와 빅데이터를 전공하는 우영찬의 포트폴리오와 블로그. 전공 공부와 프로젝트에서 배운 점을 기록합니다.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Apply the saved choice before the first paint, including on a direct article visit. */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem("devlog-theme") === "dark") {
              document.documentElement.dataset.theme = "dark";
            }
          } catch {}
        ` }} />
      </head>
      <body id="top" className="flex min-h-screen flex-col">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-paper focus:px-4 focus:py-3">
          본문 바로가기
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-20">{children}</main>
        <Footer />
        <PortfolioMotion />
      </body>
    </html>
  );
}
