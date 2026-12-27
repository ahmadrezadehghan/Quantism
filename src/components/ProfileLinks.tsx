import { ArrowUpRight, Fingerprint, Github, Globe, GraduationCap, Instagram, Linkedin, Send } from "lucide-react";
import { profiles } from "@/data/profile";

const items = [
  { ...profiles.github, Icon: Github },
  { ...profiles.linkedin, Icon: Linkedin },
  { ...profiles.instagram, Icon: Instagram },
  { ...profiles.telegram, Icon: Send },
  { ...profiles.scholar, Icon: GraduationCap },
  { ...profiles.orcid, Icon: Fingerprint },
  { ...profiles.quantism, Icon: Globe },
];

export default function ProfileLinks({ compact = false }: { compact?: boolean }) {
  return (
    <ul aria-label="Online profiles" className={compact ? "social-dock" : "profile-grid"}>
      {items.slice(0, compact ? 4 : items.length).map(({ Icon, name, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer"
            aria-label={`${name} (opens in new tab)`} title={name}
            className={compact ? "mini-link" : "profile-link"}>
            <Icon aria-hidden="true" size={compact ? 19 : 20} strokeWidth={1.75} />
            {!compact && <>{name}<ArrowUpRight aria-hidden="true" size={16} className="ml-auto" /></>}
          </a>
        </li>
      ))}
    </ul>
  );
}
