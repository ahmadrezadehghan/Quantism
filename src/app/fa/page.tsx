import RecordLinks from "./ui/RecordLinks";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownLeft, ArrowUp, ArrowUpLeft, ChevronDown, Download, Globe2, MapPin, Plus } from "lucide-react";
import Mark from "@/components/Mark";
import Flow from "@/components/Flow";
import ProfileSchema from "@/components/ProfileSchema";
import { profile, profiles } from "@/data/profile";
import { persianName } from "@/data/seo";
import { education, expertise, projects, publications } from "./content";
import { ProjectButton, ProjectDialog } from "./ui/ProjectControl";
import Publications from "./ui/Publications";
import CopyEmail from "./ui/CopyEmail";
import ProfileLinks from "./ui/ProfileLinks";

export default function PersianHome() {
  return (
    <>
      <ProfileSchema lang="fa" />
      <a href="#intro" className="skip">پرش به معرفی</a>
      <header className="fa-head" id="top">
        <div className="wrap">
          <a href="#top" aria-label="خانه"><Mark className="fa-mark" /></a>
          <nav aria-label="منوی اصلی">
            <a href="#research">پروژه‌ها</a>
            <RecordLinks />
            <a href="#contact">تماس</a>
          </nav>
          <Link className="lang-link" href="/" hrefLang="en" lang="en" dir="ltr"><Globe2 size={18} /> English</Link>
        </div>
      </header>
      <main>
        <section id="intro" className="fa-intro" aria-labelledby="fa-name">
          <div className="wrap intro-grid">
            <div className="intro-copy">
              <div className="place"><MapPin size={17} />شیراز، ایران</div>
              <h1 id="fa-name">{persianName}</h1>
              <p className="job">مهندس نرم‌افزار و پژوهشگر یادگیری ماشین</p>
              <p className="lead">روی کاربردهای هوش مصنوعی در تحلیل داده‌های سرطان، محاسبات کوانتومی و مدل‌های زبانی کار می‌کنم.</p>
              <div className="intro-links">
                <a href="#research" className="pill">پروژه‌های من <ArrowDownLeft size={19} /></a>
                <a href={profile.resume} download>دریافت رزومه <Download size={18} /></a>
              </div>
            </div>
            <div className="portrait">
              <div className="portrait-window">
                <Image src="/ahmad.jpg" alt="احمد دهقان، مهندس نرم‌افزار" sizes="440px" fill priority />
              </div>
              <span className="halo-track" aria-hidden="true"><i /></span>
              <span className="halo-track inner" aria-hidden="true"><i /></span>
            </div>
          </div>
          <Flow />
        </section>
        <section className="wrap work" id="research" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">پروژه‌های منتخب</h2>
            <a href={profiles.orcid.url}>پروفایل پژوهشی <ArrowUpLeft size={17} /></a>
          </div>
          <div className="fa-projects">
            {projects.map(({ id, title, category, points, related, link, period }) => (
              <article key={id}>
                <div className="fa-art">
                  <Image src={`/research-${id}.webp`} alt="" width={600} height={400} sizes="420px" />
                </div>
                <div className="fa-caption">
                  <p>{category}</p>
                  <h3><ProjectButton id={id} title={title} className="open-project">
                    {title}<span><Plus size={22} /></span>
                  </ProjectButton></h3>
                </div>
                <ProjectDialog id={id} title={title} label={category}>
                  <div className="fa-detail">
                    <h3>{title}</h3><bdi dir="ltr">{period}</bdi>
                    {points.map(point => <p key={point}>{point}</p>)}
                    <p>{related}</p>
                    {link && <a href={link.url}>{link.label} <ArrowUpLeft size={16} /></a>}
                  </div>
                </ProjectDialog>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap records" aria-label="سوابق علمی و حرفه‌ای">
          <details id="publications">
            <summary>مقالات و پژوهش‌ها <small>{publications.reduce((n, group) => n + group.items.length, 0).toLocaleString("fa-IR")} اثر</small><ChevronDown /></summary>
            <Publications />
          </details>
          <details id="resume">
            <summary>تحصیلات و مهارت‌ها <ChevronDown /></summary>
            <p className="byline">نام حرفه‌ای من احمد دهقان است. مقاله‌هایم را با نام <bdi dir="ltr" lang="en">{profile.academicName}</bdi> منتشر می‌کنم.</p>
            <div className="resume-grid">
              {education.map(({degree, period, project, label}) => (
                <div key={degree}><h3>{degree}</h3><small>{period}</small><p>{label} · {project}</p></div>
              ))}
            </div>
            <ul className="skills">{expertise.map(item => <li key={item.title}>{item.title}</li>)}</ul>
            <a className="download" href={profile.resume} download>دریافت رزومهٔ انگلیسی <Download size={17} /></a>
          </details>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="contact-row">
            <div>
              <h2>ارتباط با من</h2>
              <div className="address" dir="ltr">
                <a id="email-address" href={`mailto:${profile.email}`}>{profile.email}</a>
                <CopyEmail address={profile.email} />
              </div>
            </div>
            <ProfileLinks compact />
            <a className="back" aria-label="بازگشت به بالا" href="#top"><ArrowUp /></a>
          </div>
          <div className="signature" lang="en" dir="ltr">{profile.academicName}</div>
        </div>
      </footer>
    </>
  );
}
