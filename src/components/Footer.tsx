import type { CSSProperties } from "react";
import { ArrowUp, ArrowUpRight, GraduationCap } from "lucide-react";
import { education, profile, profiles } from "@/data/profile";
import CopyEmail from "./CopyEmail";
import Mark from "./Mark";
import ProfileLinks from "./ProfileLinks";

type FooterLink = { label: string; href: string; external?: boolean; download?: boolean };

const groups: { title: string; links: FooterLink[] }[] = [
  {
    title: "Engineering",
    links: [
      { label: "Software engineering", href: "#expertise" },
      { label: "Machine learning & AI", href: "#expertise" },
      { label: "Scientific computing", href: "#expertise" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Bioinformatics", href: "#expertise" },
      { label: "Quantum computing", href: "#expertise" },
      { label: "Data science & statistics", href: "#expertise" },
    ],
  },
  {
    title: "Academic",
    links: [
      { label: "Education & experience", href: "#resume" },
      { label: "Publications", href: "#publications" },
      { label: "Download résumé", href: profile.resume, download: true },
    ],
  },
  {
    title: "Portfolio",
    links: [
      { label: "Home", href: "#top" },
      { label: "Biography", href: "#biography" },
      { label: "Selected projects", href: "#research" },
    ],
  },
  {
    title: "Research profiles",
    links: [
      { label: profiles.scholar.name, href: profiles.scholar.url, external: true },
      { label: profiles.orcid.name, href: profiles.orcid.url, external: true },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: profiles.github.name, href: profiles.github.url, external: true },
      { label: profiles.linkedin.name, href: profiles.linkedin.url, external: true },
      { label: "Send an email", href: `mailto:${profile.email}` },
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
            <span>Software engineer &amp; ML researcher</span>
            <span>Shiraz, Iran</span>
          </div>

          <div className="af-grid">
            <div className="af-identity">
              <a className="af-brand-card" href="#top" aria-label={`${profile.name}, home`}>
                <div className="af-brand-lockup">
                  <Mark className="af-logo" />
                  <span className="af-brand-name">{profile.name}</span>
                  <span className="af-academic-name">{profile.academicName}</span>
                </div>
                <span className="af-brand-caption">
                  Personal portfolio <ArrowUpRight size={20} aria-hidden="true" />
                </span>
              </a>

              <div className="af-contact-block">
                <h2 id="contact-title" className="af-label">Get in touch</h2>
                <div className="af-email">
                  <a id="email-address" href={`mailto:${profile.email}`}>{profile.email}</a>
                  <CopyEmail address={profile.email} />
                </div>
                <div className="af-phones">
                  {profile.phones.map(phone => (
                    <a key={phone} href={`tel:${phone}`}>{phone}<ArrowUpRight size={14} aria-hidden="true" /></a>
                  ))}
                </div>
              </div>

              <div className="af-credentials">
                <h3 className="af-label">Education</h3>
                {education.map(({ degree }) => (
                  <a href="#resume" className="af-degree" key={degree}>
                    <span className="af-degree-icon"><GraduationCap size={22} strokeWidth={1.3} aria-hidden="true" /></span>
                    <span><strong>{degree}</strong></span>
                    <ArrowUpRight className="af-degree-arrow" size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <nav className="af-nav" aria-label="Footer navigation">
              {groups.map(({ title, links }) => (
                <div className="af-nav-group" key={title}>
                  <h3 className="af-label">{title}</h3>
                  <ul>
                    {links.map(({ label, href, external, download }) => (
                      <li key={label}>
                        <a href={href} target={external ? "_blank" : undefined}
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
            <span>Software · Science · Research</span>
            <label className="af-motion-control">
              <input type="checkbox" />
              <span>Pause motion</span>
            </label>
            <a href="#top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
          </div>

          <div className="af-bottom">
            <a className="af-bottom-brand" href="#top" aria-label={`${profile.name}, home`}><Mark className="af-bottom-mark" /></a>
            <span className="af-copyright">© {new Date().getFullYear()} {profile.name}</span>
            <div className="af-socials"><ProfileLinks /></div>
          </div>
        </div>
      </div>

      <div className="af-marquee" aria-hidden="true">
        <div className="af-marquee-track">
          {[0, 1].map(copy => (
            <div className="af-marquee-item" key={copy}>{profile.academicName.toUpperCase()}</div>
          ))}
        </div>
      </div>
    </footer>
  );
}
