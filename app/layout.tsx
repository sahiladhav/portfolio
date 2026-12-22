import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SiteAnalytics from "@/components/SiteAnalytics";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sahil Adhav's Portfolio",
  description: "Sahil Adhav: bridging product and operations. Aspiring Product Manager & Product Marketing Manager.",
};

// Runs before first paint: applies the saved theme, else the system preference.
// Prevents a light/dark flash on load.
const themeInit = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme',d?'dark':'light');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body
        className={`${inter.variable} antialiased min-h-screen flex flex-col`}
      >
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
