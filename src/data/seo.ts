import type { Metadata } from "next";
import { profile } from "./profile";

export const languages = { en: profile.site, fa: profile.site + "/fa", "x-default": profile.site };
export const persianName = "سید احمدرضا دهقانیان";

export function profileMetadata(lang: "en" | "fa"): Metadata {
  const fa = lang === "fa";
  const title = fa
    ? persianName + " (احمد دهقان) | مهندس نرم‌افزار و پژوهشگر یادگیری ماشین"
    : profile.academicName + " (Ahmad Dehghan) | Software Engineer";
  const description = fa
    ? "وب‌سایت شخصی سید احمدرضا دهقانیان (احمد دهقان)، مهندس نرم‌افزار و پژوهشگر یادگیری ماشین در شیراز. رزومه، مقالات و پروژه‌های هوش مصنوعی، محاسبات کوانتومی و بیوانفورماتیک."
    : "Ahmad Dehghan (Seyed Ahmadreza Dehghanian) is a software engineer and machine learning researcher in Shiraz. Explore his projects, publications and résumé.";
  const images = [{ url: "/ahmad.jpg", alt: fa ? persianName : profile.name }];
  return {
    verification: { google: "6nUMkP0zZ_EoNpaJgD46m4KwA_lxcoZ2uveVgEPw4m0" },
    metadataBase: new URL(profile.site),
    title, description,
    icons: {
      icon: [{ url: fa ? "/ad-fa.png" : "/ad-en.png", sizes: "192x192", type: "image/png" }],
      apple: fa ? "/ad-fa.png" : "/ad-en.png",
    },
    authors: [{ name: fa ? persianName : profile.academicName }],
    alternates: { canonical: languages[lang], languages },
    openGraph: {
      type: "profile", title, description, url: languages[lang], images,
      siteName: fa ? persianName : profile.name, locale: fa ? "fa_IR" : "en_US",
      alternateLocale: fa ? "en_US" : "fa_IR",
    },
    twitter: { card: "summary", title, description, images },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  };
}
