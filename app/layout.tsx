import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const neue = localFont({
  src: "./fonts/NeueRegrade-Variable.woff2",
  variable: "--font-neue",
  weight: "300 800",
  display: "swap",
});

/*
 * Liebling (secondary display face) is not on hand yet. When the files
 * arrive: add a second localFont() with variable "--font-liebling" and put
 * its .variable on <html>. --font-display in globals.css picks it up.
 */

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://henze.example"),
  title: {
    default: "HENZE",
    template: "%s — HENZE",
  },
  description: "HENZE — independent multidisciplinary design.",
};

export const viewport: Viewport = {
  themeColor: "#f2f0f0",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${neue.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
