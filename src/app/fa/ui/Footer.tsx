import {cv} from "../catalog";
import VanishingName from "@/components/VanishingName";
import { ArrowUp, ArrowUpRight, GraduationCap } from "lucide-react";
import { education, profile, profiles } from "../content";
import CopyEmail from "./CopyEmail";
import { profile as english } from "@/data/profile";
import Mark from "@/components/Mark";
import ProfileLinks from "./ProfileLinks";

type FooterLink = { label: string; href: string; external?: boolean; download?: boolean };

const groups: { title: string; links: FooterLink[] }[] = [
  {
    title: "مهندسی",
    links: [
      { label: "مهندسی نرم‌افزار", href: "#skill-4" },
      { label: "یادگیری ماشین و هوش مصنوعی", href: "#skill-1" },
      { label: "محاسبات علمی", href: "#skill-5" },
    ],
  },
  {
    title: "پژوهش",
    links: [
      { label: "بیوانفورماتیک", href: "#skill-2" },
      { label: "محاسبات کوانتومی", href: "#skill-0" },
      { label: "علم داده و آمار", href: "#skill-3" },
    ],
  },
  {
    title: "سوابق علمی",
    links: [
      { label: "تحصیلات و تجربه‌ها", href: "#resume" },
      { label: "مقالات", href: "#publications" },
      { label: "دریافت رزومه", href: cv, download: true },
    ],
  },
  {
    title: "وب‌سایت شخصی",
    links: [
      { label: "خانه", href: "#top" },
      { label: "دربارهٔ من", href: "#biography" },
      { label: "پروژه‌های منتخب", href: "#research" },
    ],
  },
  {
    title: "پروفایل‌های علمی",
    links: [
      { label: profiles.scholar.name, href: profiles.scholar.url, external: true },
      { label: profiles.orcid.name, href: profiles.orcid.url, external: true },
    ],
  },
  {
    title: "ارتباط",
    links: [
      { label: profiles.github.name, href: profiles.github.url, external: true },
      { label: profiles.linkedin.name, href: profiles.linkedin.url, external: true },
      { label: "ارسال ایمیل", href: `mailto:${profile.email}` },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="fa-footer">
      <div className="af-body">
        <div className="af-shell">
          <div className="af-intro">
            <span>مهندس نرم‌افزار و پژوهشگر یادگیری ماشین</span>
            <span>شیراز، ایران</span>
          </div>

          <div className="af-grid">
            <div className="af-identity">
              <a data-cursor-label="ببینید" className="af-brand-card" href="#top" aria-label={`${profile.name}، خانه`}>
                <div className="af-brand-lockup">
                  <Mark className="af-logo" />
                  <span className="af-brand-name">{profile.name}</span>
                  <span className="af-academic-name" lang="en" dir="ltr">{english.academicName}</span>
                </div>
                <span className="af-brand-caption">
                  وب‌سایت شخصی <ArrowUpRight size={20} aria-hidden="true" />
                </span>
              </a>

              <div className="af-contact-block">
                <h2 id="contact-title" className="af-label">تماس با من</h2>
                <div className="af-email">
                  <a data-cursor-label="ببینید" id="email-address" href={`mailto:${profile.email}`}>{profile.email}</a>
                  <CopyEmail address={profile.email} />
                </div>
                <div className="af-phones">
                  {profile.phones.map(phone => (
                    <a data-cursor-label="ببینید" key={phone} href={`tel:${phone}`}>{phone}<ArrowUpRight size={14} aria-hidden="true" /></a>
                  ))}
                </div>
              </div>

              <div className="af-credentials">
                <h3 className="af-label">تحصیلات</h3>
                {education.map(({ degree }, i) => (
                  <a data-cursor-label="ببینید" href={"#degree-"+i} className="af-degree" key={degree}>
                    <span className="af-degree-icon"><GraduationCap size={22} strokeWidth={1.3} aria-hidden="true" /></span>
                    <span><strong>{degree}</strong></span>
                    <ArrowUpRight className="af-degree-arrow" size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <nav className="af-nav" aria-label="پیوندهای پایین صفحه">
              {[groups.slice(0, 3), groups.slice(3)].map(row => (
                <div className="af-row" key={row[0].title}>
                  {row.map(({ title, links }) => (
                    <div className="af-nav-group" key={title}>
                      <h3 className="af-label">{title}</h3>
                      <ul>
                        {links.map(({ label, href, external, download }) => (
                          <li key={label}>
                            <a data-cursor-label="ببینید" href={href} target={external ? "_blank" : undefined}
                              rel={external ? "noopener noreferrer" : undefined}
                              download={download || undefined}>
                              {label}
                              {external && <ArrowUpRight size={13} aria-hidden="true" />}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </nav>
          </div>

          <div className="af-meta">
            <span>نرم‌افزار · علم · پژوهش</span>
            <label className="af-motion-control">
              <input type="checkbox" />
              <span>توقف حرکت</span>
            </label>
            <a data-cursor-label="ببینید" href="#top">بازگشت به بالا <ArrowUp size={14} aria-hidden="true" /></a>
          </div>

          <div className="af-bottom">
            <a data-cursor-label="ببینید" className="af-bottom-brand" href="#top" aria-label={`${profile.name}، خانه`}><Mark className="af-bottom-mark" /></a>
            <span className="af-copyright">© {new Date().getFullYear()} {profile.name}</span>
            <div className="af-socials"><ProfileLinks /></div>
          </div>
        </div>
      </div>

      <VanishingName light name={english.academicName.toUpperCase()} />
    </footer>
  );
}
