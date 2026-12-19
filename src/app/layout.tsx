import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: { default: "우영찬 Youngchan Woo — Dev Log", template: "%s | Youngchan Woo" },
  description: "러닝과 AI, 데이터를 제품으로 연결하는 프론트엔드 개발자 우영찬의 작업과 기록.",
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
    <html lang="ko">
      <body id="top" className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
