import type { Metadata } from "next";
import "./globals.css";
import FooterPage from "./Footer/page";
import HeaderPage from "./Header/page";

export const metadata: Metadata = {
  title: { default: "ychwoo — Dev Log", template: "%s | ychwoo" },
  description: "프론트엔드 개발과 배움의 기록.",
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
      <body className="flex min-h-screen flex-col">
        <HeaderPage />
        <main className="flex-1">{children}</main>
        <FooterPage />
      </body>
    </html>
  );
}
