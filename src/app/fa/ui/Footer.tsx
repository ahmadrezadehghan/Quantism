import type { CSSProperties } from "react";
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
      { label: "مهندسی نرم‌افزار", href: "#expertise" },
      { label: "یادگیری ماشین و هوش مصنوعی", href: "#expertise" },
      { label: "محاسبات علمی", href: "#expertise" },
    ],
  },
  {
    title: "پژوهش",
    links: [
      { label: "بیوانفورماتیک", href: "#expertise" },
      { label: "محاسبات کوانتومی", href: "#expertise" },
      { label: "علم داده و آمار", href: "#expertise" },
    ],
  },
  {
    title: "سوابق علمی",
    links: [
      { label: "تحصیلات و تجربه‌ها", href: "#resume" },
      { label: "مقالات", href: "#publications" },
      { label: "دریافت رزومه", href: profile.resume, download: true },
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

// Seeded positioning keeps the first render identical on server and client.
function fraction(seed: number) {
  const n = Math.sin(seed * 78.233 + 12.9898) * 43758.5453;
  return n - Math.floor(n);
}

function ParticleTransition() {
  return (
    <div className="af-particle-field" aria-hidden="true">
      {[0, 1, 2].map(layer => (
        <div className={`af-particle-layer af-particle-layer--${layer}`} key={layer}>
          {Array.from({ length: 54 }, (_, i) => {
            const seed = layer * 54 + i + 1;
            const style = {
              "--af-x": `${(fraction(seed * 3) * 100).toFixed(3)}%`,
              "--af-y": `${(100 - Math.pow(fraction(seed * 3 + 1), 2) * 86).toFixed(3)}%`,
              "--af-size": `${(1 + fraction(seed * 3 + 2) * 2.8).toFixed(2)}px`,
              "--af-opacity": (0.15 + fraction(seed * 7) * 0.46).toFixed(2),
            } as CSSProperties;
            return <i key={i} className={seed % 11 === 0 ? "af-particle-accent" : undefined} style={style} />;
          })}
        </div>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="ahmad-footer">
      <ParticleTransition />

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
                {education.map(({ degree }) => (
                  <a data-cursor-label="ببینید" href="#resume" className="af-degree" key={degree}>
                    <span className="af-degree-icon"><GraduationCap size={22} strokeWidth={1.3} aria-hidden="true" /></span>
                    <span><strong>{degree}</strong></span>
                    <ArrowUpRight className="af-degree-arrow" size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <nav className="af-nav" aria-label="پیوندهای پایین صفحه">
              {groups.map(({ title, links }) => (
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

      <div className="af-marquee" aria-hidden="true">
        <div className="af-marquee-track">
          {[0, 1].map(copy => (
            <div className="af-marquee-item" key={copy} dir="ltr" lang="en">{english.academicName.toUpperCase()}</div>
          ))}
        </div>
      </div>
    </footer>
  );
}
