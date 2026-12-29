import type { Metadata, Viewport } from "next";
import { Fredoka, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Oshudpati | Trusted Online Medicine & Healthcare Marketplace",
    template: "%s | Oshudpati",
  },
  description:
    "Buy authentic medicines, healthcare products, baby care, personal care, and wellness essentials online from trusted pharmacies and sellers across Bangladesh.",
  keywords: [
    "Oshudpati",
    "online pharmacy Bangladesh",
    "medicine marketplace",
    "buy medicine online",
    "healthcare products",
    "baby care",
    "personal care",
    "wellness products",
    "Bangladesh pharmacy",
  ],
  authors: [
    {
      name: "Zeanur Rahaman Zeon",
    },
  ],
  creator: "Zeanur Rahaman Zeon",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c7865",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fredoka.variable} h-full antialiased`}
      suppressHydrationWarning={true}
    >
      <body suppressHydrationWarning={true} className="min-h-full">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <Toaster richColors position="top-right" closeButton />
      </body>
    </html>
  );
}
