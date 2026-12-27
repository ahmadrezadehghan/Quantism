import { profileMetadata } from "@/data/seo";
import "../globals.css";

export const metadata = profileMetadata("fa");

export default function PersianLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body style={{ fontFamily: "Tahoma, Arial, sans-serif", letterSpacing: "normal" }} className="bg-mist text-ink">
        {children}
      </body>
    </html>
  );
}
