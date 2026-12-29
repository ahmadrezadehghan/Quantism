import Image from "next/image";
import { ArrowUpRight, Microscope, Plus } from "lucide-react";
import { projects } from "../content";
import { profiles } from "../content";
import GlassCard from "@/components/GlassCard";
import { ProjectButton, ProjectDialog } from "./ProjectControl";
import Publications from "./Publications";

export default function ResearchSection() {
  return (
    <section id="research" className="research-section" aria-labelledby="research-title">
      <div className="research-project-panel">
        <div className="research-watermark" aria-hidden="true">
          <Microscope className="research-watermark-solid" strokeWidth={0.65} />
          <Microscope className="research-watermark-lined" strokeWidth={0.65} />
        </div>
        <div className="shell research-project-content">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3" data-reveal>
          <div>
            <p className="kicker">۰۴ / پژوهش</p>
            <h2 id="research-title" className="section-title">پروژه‌های <em>منتخب</em></h2>
          </div>
          <a data-cursor-label="ببینید" className="text-link" href={profiles.orcid.url} target="_blank" rel="noopener noreferrer">
            شناسهٔ پژوهشگر ORCID <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="section-gap project-grid grid gap-5 lg:grid-cols-3">
          {projects.map(({ title, id, period, summary, tools, category }) => (
            <GlassCard key={id} className="project group" interactive>
              <div className={`project-art ${id}`}>
                <Image src={`/research-${id}.webp`} width={1200} height={800} alt=""
                  sizes="(max-width: 699px) 90vw, (max-width: 1440px) 36vw, 440px" quality={88} />
                <span className="project-date">{period}</span>
              </div>
              <div className="project-copy">
                <p className="category">{category}</p>
                <h3 className="card-title">
                  <ProjectButton title={title} id={id} className="open-project">
                    {title}<span className="project-plus"><Plus size={20} aria-hidden="true" /></span>
                  </ProjectButton>
                </h3>
                <p className="copy mb-6 mt-3">{summary}</p>
                <ul className="tags mt-auto">{tools.map(v => <li key={v}>{v}</li>)}</ul>
              </div>
            </GlassCard>
          ))}
        </div>
        </div>
      </div>
      <div className="research-publications">
        <div className="shell"><Publications /></div>
      </div>
      {projects.map(({ title, id, category, period, points, related, link }) => (
        <ProjectDialog key={id} title={title} id={id} label={`${category} · ${period}`}>
          <Image src={`/research-${id}.webp`} width={1200} height={800} alt="" sizes="(max-width: 720px) 94vw, 680px"
            className="aspect-[3/1] w-full object-cover" />
          <div className="p-6 sm:p-9">
            <p className="category">{category} · {period}</p>
            <h3 className="subheading mb-5">{title}</h3>
            <div className="space-y-4 text-[15px] leading-relaxed text-copy">
              {points.map(point => <p key={point}>{point}</p>)}
            </div>
            <div className="mt-6 rounded-2xl bg-blue-50 p-5">
              <p className="text-sm leading-relaxed text-blue-950">{related}</p>
              {link && (
                <a data-cursor-label="ببینید" href={link.url} target="_blank" rel="noopener noreferrer" className="text-link mt-2">
                  {link.label}<ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </ProjectDialog>
      ))}
    </section>
  );
}
