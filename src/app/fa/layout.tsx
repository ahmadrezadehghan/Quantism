import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profileMetadata } from "@/data/seo";
import "../globals.css";
import "../hero.css";
import "../sections.css";
import "../motion.css";
import "../footer.css";
import "../reference-style.css";
import "./persian.css";

const sahel = localFont({
  src: [
    { path: "../fonts/Sahel.woff", weight: "400" },
    { path: "../fonts/Sahel-VF.woff2", weight: "500 900" },
  ],
  variable: "--sahel",
  display: "swap",
});

export const metadata: Metadata = profileMetadata("fa");
// Let mobile browsers fit the desktop canvas and retain pinch zoom.
export const viewport: Viewport = { width: 1200, initialScale: undefined, themeColor: "#FFFFFF" };

export default function PersianLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={sahel.variable}>
      <body>{children}</body>
    </html>
  );
}
