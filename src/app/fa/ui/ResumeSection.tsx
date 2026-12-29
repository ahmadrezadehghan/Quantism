import IdentityRail from "./IdentityRail";
import { ArrowUpRight, BookOpen, ChevronDown, Download, FlaskConical, GraduationCap } from "lucide-react";
import { education, profile, references, projects, publications, expertise } from "../content";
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
            <p className="kicker">۰۵ / رزومه</p>
            <h2 className="section-title" id="resume-title">تحصیلات و <em>تجربه‌ها</em></h2>
          </div>
          <a data-cursor-label="ببینید" href={profile.resume} download data-light className="action primary">
            دریافت رزومهٔ انگلیسی <Download size={18} aria-hidden="true" /><span className="sr-only"> PDF</span>
          </a>
        </div>
        <div className="section-gap grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="track-title"><GraduationCap aria-hidden="true" /> تحصیلات</h3>
            <ol className="timeline">
              {education.map(({ degree, period, project, label, gpa, courses }) => (
                <GlassCard as="li" key={degree} className="entry">
                  <p className="period">{period}</p>
                  <h4>{degree}</h4>
                  <p className="copy mt-4"><strong>{label} </strong> · {project}</p>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="gpa">معدل <bdi dir="ltr">{gpa}</bdi></span>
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
              {projects.map(({ period, title, tools, accomplishment }) => (
                <GlassCard as="li" key={title} className="entry">
                  <p className="period">{period}</p>
                  <h4>{title}</h4>
                  <p className="copy mt-2">{accomplishment}</p>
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
              {publications[0].items.length} مقالهٔ داوری‌شده · {publications[1].items.length} چکیدهٔ همایش · {publications[3].items.length} مقاله در حال داوری · {publications[2].items.length} پیش‌چاپ
            </span>
            <ArrowUpRight className="mr-auto" size={19} aria-hidden="true" />
          </a>
          <details>
            <summary data-cursor-label="بخوانید">مهارت‌های فنی <ChevronDown size={18} aria-hidden="true" /></summary>
            <dl className="grid gap-5 pb-7 sm:grid-cols-2 lg:grid-cols-3">
              {expertise.map(({ title, toolkit }) => (
                <div key={title}>
                  <dt className="mb-1 font-medium">{title}</dt>
                  <dd dir="ltr" lang="en" className="text-sm leading-relaxed text-copy">{toolkit}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details>
            <summary data-cursor-label="بخوانید">معرف‌های دانشگاهی <ChevronDown size={18} aria-hidden="true" /></summary>
            <div className="grid gap-7 pb-7 sm:grid-cols-2">
              {references.map(({ name, title, emails, phone }) => (
                <div dir="ltr" lang="en" key={name} className="flex min-w-0 flex-col items-start text-sm">
                  <h3 className="text-base font-medium">{name}</h3>
                  <p className="mb-3 mt-1 text-copy">{title}</p>
                  {emails.map(email => <a data-cursor-label="ببینید" className="ref-link" href={`mailto:${email}`} key={email}>{email}</a>)}
                  <a data-cursor-label="ببینید" className="ref-link" href={`tel:${phone.startsWith("98") ? "+" : "+1"}${phone.replaceAll("-", "")}`}>{phone}</a>
                </div>
              ))}
            </div>
          </details>
        </GlassCard>
      </div>
    </section>
  );
}
