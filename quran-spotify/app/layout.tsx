import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Player from "@/components/Player";
import { PlayerProvider } from "@/context/PlayerContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quran Spotify",
  description: "Listen to the Holy Quran",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white h-screen flex flex-col overflow-hidden`}
      >
        <PlayerProvider>
          <div className="flex flex-1 overflow-hidden gap-2 p-2">
            <Sidebar />
            <main className="flex-1 bg-neutral-900 rounded-lg overflow-y-auto relative">
               {children}
            </main>
          </div>
          <div className="h-24 w-full flex-shrink-0">
              <Player />
          </div>
        </PlayerProvider>
      </body>
    </html>
  );
}
