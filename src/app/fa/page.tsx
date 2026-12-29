import Link from "next/link";
import Image from "next/image";
import {
  Atom,
  BrainCircuit,
  ChartNoAxesCombined,
  CodeXml,
  Dna,
  Orbit,
  Download,
} from "lucide-react";
import { profile, profiles, education, expertise } from "./content";
import { studies, cv, dates, digits, works, groups, github } from "./catalog";
import Header from "./ui/Header";
import Publications from "./ui/Publications";
import CopyEmail from "./ui/CopyEmail";
import ProfileSchema from "@/components/ProfileSchema";
import VanishingName from "@/components/VanishingName";
import Mark from "@/components/Mark";
const icons = [Atom, BrainCircuit, Dna, ChartNoAxesCombined, CodeXml, Orbit];
const social = [
  profiles.scholar,
  profiles.orcid,
  profiles.github,
  profiles.linkedin,
];
export default function Home() {
  return (
    <>
      <ProfileSchema lang="fa" />
      <a className="skip" href="#top">
        پرش به محتوا
      </a>
      <Header />
      <main>
        <section id="top" tabIndex={-1}>
          <div className="wrap intro">
            <div>
              <small>احمد دهقان · شیراز، ایران</small>
              <h1>{profile.academicName}</h1>
              <h2>مهندس نرم‌افزار و پژوهشگر یادگیری ماشین</h2>
              <p>
                برای تحلیل داده‌های سرطان، پاسخ‌گویی به پرسش‌های مالی و
                شبیه‌سازی مدارهای کوانتومی، مدل و نرم‌افزار می‌سازم.
              </p>
              <div className="row">
                <a className="btn" href="#research">
                  مشاهدهٔ پروژه‌ها ←
                </a>
                <a className="btn light" href={cv} download>
                  <Download /> دانلود رزومهٔ فارسی
                </a>
                <a href="#contact">پیشنهاد همکاری</a>
              </div>
              <div className="row profiles" dir="ltr">
                {social.map((s) => (
                  <a key={s.url} href={s.url}>
                    {s.name} ↗
                  </a>
                ))}
              </div>
            </div>
            <div className="portrait">
              <Image
                alt="سید احمدرضا دهقانیان"
                priority
                src="/ahmad2.png"
                fill
                sizes="460px"
                quality={88}
              />
            </div>
          </div>
          <div className="wrap stats">
            {groups.map((g, i) => (
              <div key={g}>
                <b>{digits(works.filter((w) => w.kind === i).length)}</b>
                {
                  [
                    "مقالهٔ داوری‌شده",
                    "اثر همایشی",
                    "پیش‌چاپ در رزومه",
                    "دست‌نوشتهٔ ارسال‌شده",
                  ][i]
                }
              </div>
            ))}
          </div>
        </section>
        <section id="research">
          <div className="wrap">
            <small>۰۱ / پژوهش</small>
            <h2>پروژه‌های منتخب</h2>
            <div className="grid">
              {studies.map((p) => (
                <article className="card project" key={p.id}>
                  <Image
                    alt=""
                    src={"/research-" + p.id + ".webp"}
                    width={720}
                    height={480}
                    sizes="380px"
                  />
                  <div>
                    <small>
                      {dates(p.period)} · {p.status}
                    </small>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                    <p className="tools" dir="ltr">
                      {p.tools.join(" · ")}
                    </p>
                    <a href={p.path}>مشاهدهٔ پروژه ←</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="biography">
          <div className="wrap duo">
            <div>
              <small>۰۲ / دربارهٔ من</small>
              <h2>از پیش‌بینی انرژی تا تحلیل داده‌های پزشکی</h2>
              <bdi lang="en">Seyed Ahmadreza Dehghanian</bdi>
            </div>
            <div>
              <p>
                من احمد دهقان هستم. کوانتیسم را برای معرفی نرم‌افزارها و
                پژوهش‌هایم ساخته‌ام. در دورهٔ کارشناسی یک سامانهٔ پیشنهادگر
                ساختم و در کارشناسی ارشد مهندسی نرم‌افزار روی استخراج پاسخ از
                متن‌های مالی کار کردم.
              </p>
              <p>
                در مقاله‌های انرژی، مسئله پیش‌بینی تولید برق بود. در پژوهش سرطان
                معده با مسئله‌ای متفاوت روبه‌رو شدم؛ چطور می‌توان با داده‌های
                ژنی و بالینی، تفاوت بقای بیماران را سنجید؟ در هر دو حوزه، انتخاب
                روش ارزیابی به اندازهٔ خود مدل برایم مهم است.
              </p>
              <p>
                برای ادامهٔ تحصیل در مقطع دکتری به هوش مصنوعی قابل اعتماد،
                به‌ویژه در کاربردهای زیست‌پزشکی و کوانتومی، علاقه دارم.
              </p>
            </div>
          </div>
        </section>
        <section id="expertise">
          <div className="wrap">
            <small>۰۳ / تخصص‌ها</small>
            <h2>مهارت‌ها در عمل</h2>
            <div className="grid">
              {expertise.map((s, i) => {
                const Icon = icons[i],
                  p = studies[[1, 2, 0, 0, 2, 1][i]];
                return (
                  <article className="card" key={s.title}>
                    <Icon />
                    <h3>
                      {
                        [
                          "الگوریتم‌های کوانتومی",
                          "یادگیری ماشین",
                          "بیوانفورماتیک",
                          "آمار و تحلیل بقا",
                          "مهندسی نرم‌افزار",
                          "شبیه‌سازی علمی",
                        ][i]
                      }
                    </h3>
                    <p>{s.description}</p>
                    <p dir="ltr" className="tools">
                      {s.tools.slice(0, 4).join(" · ")}
                    </p>
                    <a href={p.path}>{p.title} ←</a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <Publications />
        <section id="resume">
          <div className="wrap">
            <small>۰۵ / رزومه</small>
            <div className="row split">
              <h2>تحصیلات و تجربه‌های پژوهشی</h2>
              <a className="btn" href={cv} download>
                دانلود رزومهٔ فارسی <Download />
              </a>
            </div>
            <div className="duo">
              {education.map((e, i) => (
                <article className="card" key={e.degree}>
                  <small>{e.period}</small>
                  <h3>{e.degree}</h3>
                  <p>
                    {e.label}‌ من — {e.project}
                  </p>
                  <details>
                    <summary>درس‌های منتخب</summary>
                    <p>{e.courses}</p>
                  </details>
                  {!i && (
                    <a href={github + "MasterthesisPDF"}>منبع پایان‌نامه ↗</a>
                  )}
                </article>
              ))}
            </div>
            {studies.map((p) => (
              <div className="timeline" key={p.id}>
                <small>{dates(p.period)}</small>
                <a href={p.path}>{p.title}</a>
                <span>{p.summary}</span>
              </div>
            ))}
            <small>
              نسخهٔ فارسی · ۲۹ دسامبر ۲۰۲۶ · اطلاعات معرف‌ها در صورت درخواست
              ارائه می‌شود.
            </small>
          </div>
        </section>
        <section id="contact">
          <div className="wrap duo">
            <div>
              <small>۰۶ / ارتباط</small>
              <h2>همکاری پژوهشی</h2>
              <p>
                موضوع، داده‌های در دسترس و نتیجه‌ای را که از همکاری انتظار
                دارید، برایم بنویسید.
              </p>
              <div className="row">
                <a className="btn" href={"mailto:" + profile.email}>
                  ارسال ایمیل ↗
                </a>
                <a href={profiles.linkedin.url}>LinkedIn ↗</a>
              </div>
            </div>
            <div>
              <details open>
                <summary>برای بررسی یک پیشنهاد چه اطلاعاتی لازم است؟</summary>
                <p>
                  یک خلاصه از مسئله، زمان‌بندی و نقش پیشنهادی من کافی است. برای
                  داده‌های حساس، فقط ساختار داده را توضیح دهید.
                </p>
              </details>
              <details>
                <summary>کدام کدها در دسترس‌اند؟</summary>
                <p>
                  <a href={github + "Gastric_Cancer"}>
                    اسکریپت‌های تحلیل سرطان معده
                  </a>{" "}
                  و <a href={profiles.github.url}>سایر مخزن‌های عمومی</a> در
                  گیت‌هاب قابل بررسی‌اند.
                </p>
              </details>
              <details>
                <summary>چطور دربارهٔ نگارش مشترک مقاله صحبت کنیم؟</summary>
                <p>
                  پرسش پژوهش، مرحلهٔ فعلی مقاله و نوع تحلیل موردنیاز را بفرستید
                  تا امکان مشارکت را بررسی کنم.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <div className="grid">
            <div>
              <div className="brand">
                <Mark />
                احمد دهقان
              </div>
              <div className="row" dir="ltr">
                <a id="email-address" href={"mailto:" + profile.email}>
                  {profile.email}
                </a>
                <CopyEmail address={profile.email} />
              </div>
              <a dir="ltr" href={"tel:" + profile.phones[0]}>
                {profile.phones[0]}
              </a>
            </div>
            <div>
              <h3>دسترسی سریع</h3>
              <div className="row">
                <a href="#research">پروژه‌ها</a>
                <a href="/fa/publications">مقالات</a>
                <a href="#resume">رزومه</a>
              </div>
            </div>
            <div>
              <h3>پروفایل‌ها</h3>
              <div className="row" dir="ltr">
                {social.map((p) => (
                  <a href={p.url} key={p.url}>
                    {p.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="row split end">
            <span>© {digits(new Date().getFullYear())} Quantism</span>
            <Link href="/">English</Link>
            <label className="af-motion-control">
              <input type="checkbox" id="pause" /> توقف حرکت
            </label>
            <a href="#top">بازگشت به بالا ↑</a>
          </div>
          <VanishingName light name="SEYED AHMADREZA DEHGHANIAN" />
        </div>
      </footer>
    </>
  );
}
