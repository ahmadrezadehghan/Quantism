import Image from "next/image";
import { ArrowUpRight, Microscope, ArrowLeft } from "lucide-react";
import { studies, dates } from "../catalog";
import { profiles } from "../content";
import GlassCard from "@/components/GlassCard";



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
            پروفایل ORCID <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="section-gap project-grid grid gap-5 lg:grid-cols-3">
          {studies.map(({ path, status, title, id, period, summary, tools, category }) => (
            <GlassCard key={id} className="project group" interactive>
              <div className={`project-art ${id}`}>
                <Image src={`/research-${id}.webp`} width={1200} height={800} alt=""
                  sizes="(max-width: 699px) 90vw, (max-width: 1440px) 36vw, 440px" quality={88} />
                <span className="project-date">{dates(period)}</span>
              </div>
              <div className="project-copy">
                <p className="category">{category} · {status}</p>
                <h3 className="card-title">
                  <a href={path} className="open-project">
                    {title}<span className="project-plus"><ArrowLeft size={20} aria-hidden="true" /></span>
                  </a>
                </h3>
                <p className="copy mb-6 mt-3">{summary}</p>
                <ul className="tags mt-auto">{tools.map(v => <li key={v}>{v}</li>)}</ul><span className="project-hint">مشاهدهٔ پروژه ←</span>
              </div>
            </GlassCard>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
