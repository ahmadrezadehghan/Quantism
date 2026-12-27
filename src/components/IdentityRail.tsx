import { profile } from "@/data/profile";

/** Decorative identity system shared by the hero and editorial sections. */
export default function IdentityRail({ hero = false }: { hero?: boolean }) {
  return (
    <aside className={`identity-rail${hero ? " identity-rail--hero" : ""}`} aria-hidden="true">
      <span className="identity-rail-dots" />
      <span className="identity-rail-hatch" />
      <span className="identity-rail-dots" />
      <span className="identity-rail-line identity-rail-line--short" />
      <span className="identity-rail-text">2026</span>
      <span className="identity-rail-line identity-rail-line--long" />
      <span className="identity-rail-text">{profile.name}</span>
      <span className="identity-rail-dots" />
      <span className="identity-rail-hatch" />
      <span className="identity-rail-dots" />
    </aside>
  );
}
