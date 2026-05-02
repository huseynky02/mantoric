import type { Metadata } from "next";
import { Geist, Geist_Mono, Cinzel } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

import { ClerkProvider } from '@clerk/nextjs';

export const metadata: Metadata = {
  title: "Mantoric - Digital Stoicism",
  description: "High-value digital community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} h-full antialiased`}
      >
        <body className="h-full bg-[#000000] text-[#e8e8e8] font-sans selection:bg-white/10 selection:text-white">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
