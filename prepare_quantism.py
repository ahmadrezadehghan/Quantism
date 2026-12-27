"""Apply portfolio updates once, then rerun production checks with --check."""
from pathlib import Path
import json, os, re, sys, subprocess, zipfile
from html import unescape

root = Path(__file__).resolve().parent
os.chdir(root)
def read(path):
    return Path(path).read_text(encoding="utf-8")
def write(path, data):
    p = Path(path)
    p.parent.mkdir(exist_ok=True, parents=True)
    p.write_text(data, encoding="utf-8", newline="\n")
def replace(path, old, new):
    s = read(path)
    assert old in s, path
    write(path, s.replace(old,new))

def prepare():
    if Path("src/app/(en)/page.tsx").exists():
        return
    unused = ["help.txt","polish_quantism.py","public/left-rail.webp","src/app/favicon.ico"] + [
        f"src/components/{name}.tsx" for name in ("Achievements","Flags","TradeInstruments","TradeLikePro")]
    source = "\n".join(read(p) for p in Path("src").rglob("*") if p.suffix in (".ts",".tsx",".css") and p.as_posix() not in unused)
    for name in unused:
        assert "/"+Path(name).stem not in source, name
    backup = Path.home()/"Documents/ChatGPT/ahmad/quantism-before-seo.zip"
    with zipfile.ZipFile(backup,"x",zipfile.ZIP_DEFLATED) as z:
        for folder in ("src","public"):
            for p in Path(folder).rglob("*"):
                if p.is_file(): z.write(p)
        for p in (".gitignore","README.md","help.txt","polish_quantism.py"): z.write(p)
    with zipfile.ZipFile(backup) as z:
        assert z.testzip() is None
    for name in unused:
        Path(name).unlink()
    write(".gitignore",read(".gitignore").rstrip()+"\n.vercel/\n/prepare_quantism.py\n")
    replace("src/data/profile.ts",'site: "https://quantism.vercel.app"', 'site: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://quantism.vercel.app").origin')
    for file in ("hero","footer","sections"):
        path = f"src/app/{file}.css"
        write(path,re.sub(r'background: url\("/tide.webp"\)[^;]+;', 'background: radial-gradient(ellipse at bottom, #91b5aa, transparent 70%);',read(path)))
    replace("src/components/Biography.tsx","I’m Ahmad, a software engineer based in Shiraz. I publish as {profile.academicName}.",
        "I’m Ahmad Dehghan, a software engineer based in Shiraz. I publish as {profile.academicName}.")
    replace("src/components/Biography.tsx",'<div className="founder-roles"', '''<a href="/fa" lang="fa" dir="rtl" hrefLang="fa" className="inline-block mt-5 underline underline-offset-4">
            معرفی فارسی سید احمدرضا دهقانیان
          </a>
          <div className="founder-roles"''')
    layout = read("src/app/layout.tsx").replace('"./','"../')
    layout = layout[:layout.index("const title")] + 'import { profileMetadata } from "@/data/seo";\n\nexport const metadata: Metadata = profileMetadata("en");\n\n' + layout[layout.index("export const viewport"):]
    write("src/app/(en)/layout.tsx",layout.replace('import { profile } from "@/data/profile";\n',''))
    page = read("src/app/page.tsx")
    page = page[:page.index("import { profile,")] + 'import ProfileSchema from "@/components/ProfileSchema";\n\n' + page[page.index("export default"):]
    write("src/app/(en)/page.tsx", re.sub(r'<script type=.*?/>','<ProfileSchema lang="en" />',page))
    Path("src/app/layout.tsx").unlink()
    Path("src/app/page.tsx").unlink()
    write("src/data/seo.ts",'''import type { Metadata } from "next";
import { profile } from "./profile";

export const languages = { en: profile.site, fa: profile.site + "/fa", "x-default": profile.site };
export const persianName = "سید احمدرضا دهقانیان";

export function profileMetadata(lang: "en" | "fa"): Metadata {
  const fa = lang === "fa";
  const title = fa
    ? persianName + " (احمد دهقان) | مهندس نرم‌افزار و پژوهشگر یادگیری ماشین"
    : profile.academicName + " (Ahmad Dehghan) | Software Engineer";
  const description = fa
    ? "رزومه و پژوهش‌های احمدرضا دهقانیان، مهندس نرم‌افزار در شیراز، در زمینه هوش مصنوعی، یادگیری ماشین کوانتومی، بیوانفورماتیک و پردازش زبان طبیعی."
    : "Ahmad Dehghan (Seyed Ahmadreza Dehghanian) is a software engineer and machine learning researcher in Shiraz. Explore his projects, publications and résumé.";
  const images = [{ url: "/ahmad.jpg", alt: fa ? persianName : profile.name }];
  return {
    metadataBase: new URL(profile.site),
    title, description,
    authors: [{ name: fa ? persianName : profile.academicName }],
    alternates: { canonical: languages[lang], languages },
    openGraph: {
      type: "profile", title, description, url: languages[lang], images,
      siteName: profile.name, locale: fa ? "fa_IR" : "en_US",
      alternateLocale: fa ? "en_US" : "fa_IR",
    },
    twitter: { card: "summary", title, description, images },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  };
}
''')
    write("src/components/ProfileSchema.tsx",'''import { profile, profiles } from "@/data/profile";
import { languages, persianName } from "@/data/seo";

export default function ProfileSchema({ lang }: { lang: "en" | "fa" }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: lang,
    url: languages[lang],
    mainEntity: {
      "@type": "Person",
      "@id": profile.site + "/#person",
      name: profile.academicName,
      givenName: "Seyed Ahmadreza",
      familyName: "Dehghanian",
      alternateName: [
        profile.name, "Ahmadreza Dehghan", "Ahmadreza Dehghanian", "Ahmad Dehghanian",
        "Seyed Ahmad Dehghanian", "Seyed Ahmad Reza Dehghanian", "Ahmad Dehghanain",
        persianName, "سید احمد رضا دهقانیان", "احمدرضا دهقانیان", "احمد دهقانیان",
        "احمد دهقان", "احمدرضا دهقان", "احمد رضا دهقان", "سید احمد دهقان",
      ],
      url: profile.site,
      image: profile.site + "/ahmad.jpg",
      jobTitle: ["Software Engineer", "Machine Learning Researcher", "مهندس نرم‌افزار", "پژوهشگر یادگیری ماشین"],
      knowsAbout: ["Machine learning", "Bioinformatics", "Quantum computing", "Natural language processing"],
      sameAs: Object.values(profiles).map(p => p.url).filter(url => url !== profile.site),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\\\u003c") }} />;
}
''')
    write("src/app/robots.ts",'''import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: profile.site + "/sitemap.xml",
  };
}
''')
    write("src/app/sitemap.ts",'''import type { MetadataRoute } from "next";
import { languages } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [languages.en, languages.fa].map(url => ({ url, alternates: { languages } }));
}
''')
    write("src/app/fa/layout.tsx",'''import { profileMetadata } from "@/data/seo";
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
''')
    write("src/app/fa/page.tsx",'''import Image from "next/image";
import Link from "next/link";
import ProfileSchema from "@/components/ProfileSchema";
import { profile, profiles } from "@/data/profile";
import { persianName } from "@/data/seo";

export default function PersianProfile() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10 sm:py-16 text-lg leading-9">
      <ProfileSchema lang="fa" />
      <nav className="flex flex-wrap justify-between gap-3 border-b border-black/15 pb-5 text-base">
        <span>شیراز، ایران</span>
        <Link href="/" hrefLang="en" lang="en" dir="ltr" className="underline underline-offset-4">English portfolio ↗</Link>
      </nav>
      <header className="flex flex-col sm:flex-row items-start sm:items-center gap-6 py-10">
        <Image src="/ahmad.jpg" alt={persianName} width={144} height={144} priority
          className="rounded-full object-cover w-36 h-36" />
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold leading-relaxed">{persianName}</h1>
          <p className="text-emerald-800">مهندس نرم‌افزار و پژوهشگر یادگیری ماشین</p>
        </div>
      </header>
      <p>
        من احمدرضا دهقانیان هستم. در محیط حرفه‌ای با نام احمد دهقان و در مقالات علمی با نام{" "}
        <bdi lang="en">{profile.academicName}</bdi> فعالیت می‌کنم.
        در پایان‌نامهٔ کارشناسی ارشد مهندسی نرم‌افزار، بررسی کردم که چگونه می‌توان از متن‌های غیررسمی تلگرام
        پاسخ‌های ساختاریافته برای پرسش‌های مالی استخراج کرد.
      </p>
      <h2 className="mt-10 mb-4 text-2xl font-bold">پژوهش‌ها و پروژه‌ها</h2>
      <ul className="space-y-5">
        <li><strong>بیوانفورماتیک</strong> — برای بررسی بقای بیماران مبتلا به سرطان معده، داده‌های بیان ژن و متیلاسیون دی‌ان‌ای را با اطلاعات بالینی ترکیب کردم.</li>
        <li><strong>یادگیری ماشین کوانتومی</strong> — روش‌های نمایش داده‌هایی مانند زاویه‌های ساختار پروتئین و وزن یال‌های گراف را با استفاده از کیوبیت‌ها بررسی کردم.</li>
        <li><strong>هوش مصنوعی</strong> — در شش پروژه بررسی کردم که مدل‌های زبانی چگونه برنامه‌ریزی می‌کنند، مراحل قبلی را به خاطر می‌سپارند و پاسخ‌هایشان را با شواهد می‌سنجند.</li>
      </ul>
      <div className="flex flex-wrap gap-4 my-9 text-base">
        <a className="rounded-full bg-ink text-white px-5 py-2" href={profile.resume}>دریافت رزومهٔ انگلیسی (PDF)</a>
        <Link className="rounded-full border border-current px-5 py-2" href="/#research">پروژه‌ها و مقالات به انگلیسی</Link>
      </div>
      <footer className="border-t border-black/15 pt-6 flex flex-wrap gap-5 text-base underline underline-offset-4">
        <a href={profiles.scholar.url}>گوگل اسکالر</a>
        <a href={profiles.github.url}>گیت‌هاب</a>
        <a href={profiles.linkedin.url}>لینکدین</a>
        <a dir="ltr" href={`mailto:${profile.email}`}>{profile.email}</a>
      </footer>
    </main>
  );
}
''')
    readme = read("README.md").replace("Extract the ZIP and open", "Open").replace("src/app/page.tsx","src/app/(en)/page.tsx").replace("src/app/layout.tsx","src/data/seo.ts").replace("Search and social metadata, local Geist font","Search and social metadata").replace("glass artwork, project images, sharing card,","project images,")
    write("README.md",readme.split("The existing Quantism")[0]+"""## Deploy to Vercel

Import the GitHub repository as a Next.js project with the repository root as the project directory. Use the default build settings. The primary URL defaults to https://quantism.vercel.app. If the production hostname differs, set NEXT_PUBLIC_SITE_URL to the full HTTPS origin in Vercel and redeploy. Use one production domain for both languages.

The English portfolio lives at / and the Persian profile at /fa. Update src/app/fa/page.tsx when changing the English biography or projects. Both pages use public/ahmad.jpg for sharing. After deployment, check /robots.txt and /sitemap.xml on the production domain and submit the sitemap in Google Search Console. Review the public résumé and academic reference contact details before publishing.

Geist is self-hosted under the SIL Open Font License in src/app/fonts/OFL.txt.
""")

def check():
    os.environ["NEXT_TELEMETRY_DISABLED"]="1"
    for task in ("lint","build","typecheck"):
        subprocess.run(["npm.cmd","run",task],check=True)
    out = Path(".next/server/app")
    for path,lang in [("index","en"),("fa","fa")]:
        html = read(out/(path+".html"))
        assert f'<html lang="{lang}"' in html
        assert html.count('rel="canonical"')==1 and 'hrefLang="fa"' in html or (html.count('rel="canonical"')==1 and 'hreflang="fa"' in html)
        schema = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',html)[1])
        assert schema["mainEntity"]["@type"]=="Person"
        assert html.count("<h1")==1
        print(path, schema["url"], "verified")
    assert read(out/"sitemap.xml.body").count("<loc>")==2
    assert "/sitemap.xml" in read(out/"robots.txt.body")
    print("Sitemap and robots verified")
if __name__=="__main__":
    if "--check" not in sys.argv:
        prepare()
    check()
