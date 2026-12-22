import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Marquee } from "@/components/ui/Marquee";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alphafusionltd.com"),
  title: {
    default: "Alpha Fusion | Innovating Today, Building Tomorrow",
    template: "%s | Alpha Fusion",
  },
  description:
    "Alpha Fusion is a full-stack IT solutions company delivering modern web, mobile, backend, AI and cloud solutions.",
  icons: { icon: "/logo1.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090d1c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jakarta.variable} ${serif.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Suspense fallback={<div className="h-24" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1 pt-24">{children}</main>
        <Marquee reverse />
        <Footer />
      </body>
    </html>
  );
}
