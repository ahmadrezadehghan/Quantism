import {cv, studies, dates, digits} from "../catalog";
import IdentityRail from "./IdentityRail";
import { ArrowUpRight, BookOpen, ChevronDown, Download, FlaskConical, GraduationCap } from "lucide-react";
import { education, publications } from "../content";
import GlassCard from "@/components/GlassCard";

export default function ResumeSection() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="block-section resume">
      <div className="education-watermark" aria-hidden="true">
        <GraduationCap className="education-watermark-icon" strokeWidth={0.8} />
      </div>
      <IdentityRail />
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="kicker">۰۶ / رزومه</p>
            <h2 className="section-title" id="resume-title">تحصیلات و <em>تجربه‌ها</em></h2>
          </div>
          <a data-cursor-label="ببینید" href={cv} download data-light className="action primary">
            دریافت رزومهٔ فارسی <Download size={18} aria-hidden="true" /><span className="sr-only"> PDF</span>
          </a>
        </div>
        <div className="section-gap grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="track-title"><GraduationCap aria-hidden="true" /> تحصیلات</h3>
            <ol className="timeline">
              {education.map(({ degree, period, project, label, courses }, i) => (
                <GlassCard as="li" key={degree} className="entry">
                  <p className="period">{dates(period)}</p>
                  <h4 id={"degree-"+i}>{degree}</h4>
                  <p className="copy mt-4"><strong>{label} </strong> · {project}</p>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">

                    <details className="coursework">
                      <summary data-cursor-label="بخوانید">درس‌ها <ChevronDown size={15} aria-hidden="true" /></summary>
                      <p className="mt-1 text-right text-sm leading-relaxed text-copy">{courses}</p>
                    </details>
                  </div>
                </GlassCard>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="track-title"><FlaskConical aria-hidden="true" /> تجربه‌های پژوهشی</h3>
            <ol className="timeline">
              {studies.map(({ period, title, tools, path, summary }) => (
                <GlassCard as="li" key={title} className="entry">
                  <p className="period">{dates(period)}</p>
                  <h4><a href={path}>{title} ←</a></h4>
                  <p className="copy mt-2">{summary}</p>
                  <p className="mt-4 text-sm font-medium text-pine">{tools.join(" · ")}</p>
                </GlassCard>
              ))}
            </ol>
          </div>
        </div>
        <GlassCard as="div" className="resume-more mt-9">
          <a data-cursor-label="ببینید" className="record-link" href="#publications">
            <BookOpen aria-hidden="true" size={20} />
            <span>
              {digits(publications[0].items.length)} مقالهٔ داوری‌شده · {digits(publications[1].items.length)} چکیدهٔ همایش · {digits(publications[3].items.length)} دست‌نوشتهٔ ارسال‌شده · {digits(publications[2].items.length)} پیش‌چاپ
            </span>
            <ArrowUpRight className="mr-auto" size={19} aria-hidden="true" />
          </a>
          <p className="copy mt-4">اطلاعات معرف‌ها در صورت درخواست ارائه می‌شود.</p>
        </GlassCard>
      </div>
    </section>
  );
}
