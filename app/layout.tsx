import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "神経衰弱ゲーム",
  description: "Next.js + React + TypeScript で作る学習用の神経衰弱ゲーム"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
