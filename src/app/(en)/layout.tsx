import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";
import "../hero.css";
import "../sections.css";
import "../motion.css";
import "../footer.css";
import "../reference-style.css";

const geist = localFont({
  src: "../fonts/geist.woff2",
  variable: "--geist",
  weight: "100 900",
  display: "swap",
});

import { profileMetadata } from "@/data/seo";

export const metadata: Metadata = profileMetadata("en");

export const viewport: Viewport = { themeColor: "#F8FAF9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="bg-mist font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
