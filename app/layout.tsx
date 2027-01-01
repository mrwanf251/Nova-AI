
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nova AI | Your AI Assistant",
  description: "Your intelligent AI workspace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
