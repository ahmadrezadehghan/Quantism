import type { Metadata, Viewport } from "next";
import { profileMetadata } from "@/data/seo";
import localFont from "next/font/local";
import "../globals.css";
import "../hero.css";
import "../sections.css";
import "../motion.css";
import "../footer.css";
import "../reference-style.css";
import "./persian.css";

const sahel = localFont({
  src: "../fonts/Sahel-VF.woff2",
  variable: "--geist",
  weight: "300 900",
  display: "swap",
});


export const metadata: Metadata = profileMetadata("fa");

export const viewport: Viewport = { width: 1120, initialScale: undefined, themeColor: "#165af5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={sahel.variable}>
      <body className="bg-mist font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
