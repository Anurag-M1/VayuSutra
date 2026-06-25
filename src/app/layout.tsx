import type { Metadata } from "next";
import { Inter, IBM_Plex_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const devanagari = IBM_Plex_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VayuSutra · Delhi Air Pollution Innovation Challenge 2026",
  description: "Government of NCT of Delhi — VayuSutra Junction Tower: a 4-stage hybrid filtration system for traffic junctions and market zones.",
  keywords: ["Delhi", "Air Pollution", "VayuSutra", "Innovation", "Cabinet", "Government"],
  authors: [{ name: "VayuSutra Initiative" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${devanagari.variable} antialiased bg-background text-foreground`}
        style={{ fontFamily: "var(--font-inter), var(--font-devanagari), system-ui, sans-serif" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
