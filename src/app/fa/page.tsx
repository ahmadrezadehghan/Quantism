import Image from "next/image";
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
