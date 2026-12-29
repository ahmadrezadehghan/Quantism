import IdentityRail from "./IdentityRail";
import { ArrowDownRight, Blocks, Braces, ChartNoAxesCombined, Compass } from "lucide-react";

const steps = [
  { n: "۰۱", title: "تعریف مسئله", text: "پرسش و معیار موفقیت را مشخص می‌کنم.", Icon: Compass },
  { n: "۰۲", title: "آماده‌سازی داده‌ها", text: "داده‌ها را پاک‌سازی و مرتب می‌کنم.", Icon: Blocks },
  { n: "۰۳", title: "پیاده‌سازی", text: "مدل را می‌سازم و آزمایش می‌کنم.", Icon: Braces },
  { n: "۰۴", title: "اعتبارسنجی", text: "نتایج را می‌سنجم و مستند می‌کنم.", Icon: ChartNoAxesCombined },
];

export default function ProcessSection() {
  return (
    <section id="process" className="process-section" aria-labelledby="process-title">
      <IdentityRail />
      <div className="shell">
        <div className="process-heading" data-reveal>
          <div><p className="kicker">۰۳ / روش کار</p><h2 id="process-title" className="section-title">از طرح پرسش<br /><em>تا ارزیابی نتیجه</em></h2></div>
          <p className="process-intro">هر آزمایش را طوری ثبت می‌کنم که قابل تکرار باشد.</p>
        </div>
        <div className="process-grid">
          {steps.map(({ n, title, text, Icon }, index) => (
            <article className={`process-card process-card-${index + 1}`} key={n} data-reveal>
              <div className="process-card-top"><Icon size={34} strokeWidth={1.5} /><span>{n}</span></div>
              <h3>{title}</h3><p>{text}</p>
              <span className="process-card-arrow"><ArrowDownRight size={18} /></span>
            </article>
          ))}
          <div className="process-core" aria-hidden="true"><span>AD</span></div>
        </div>
      </div>
    </section>
  );
}
