import { Geist, Geist_Mono, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://amplusai.com"),
  title: "AI Insight Korea",
  description: "경험에서 나온 인사이트, 기술로 만드는 미래 — 산업 인사이트·글로벌 비즈니스·AI 기술·여행·쇼핑 플랫폼",

  verification: {
    google: "Co1x-SZH_ysJV5O2TWFvyA-rZ4xdZG0PWWalQdgwF50",
  },

  openGraph: {
    title: "AI Insight Korea",
    description: "경험에서 나온 인사이트, 기술로 만드는 미래 — 산업 인사이트·글로벌 비즈니스·AI 기술·여행·쇼핑 플랫폼",
    url: "https://amplusai.com",
    siteName: "AI Insight Korea",
    images: [
      {
        url: "/og-image-v2.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink">
        <Navbar />
        {children}
        <Footer />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7527937682633994"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}