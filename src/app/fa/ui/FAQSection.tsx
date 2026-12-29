import { ArrowUpRight, Plus } from "lucide-react";
import { profile } from "../content";

const faqs = [
  { q: "در چه زمینه‌هایی کار می‌کنید؟", a: "یادگیری ماشین، محاسبات کوانتومی و بیوانفورماتیک." },
  { q: "برای همکاری پژوهشی فرصت دارید؟", a: "بله، لطفاً شرح کوتاهی از پروژه را ایمیل کنید." },
  { q: "برای ساخت نمونهٔ اولیهٔ پژوهشی کمک می‌کنید؟", a: "بله، هدف، داده‌ها و خروجی موردنظرتان را بفرستید." },
  { q: "کجا زندگی می‌کنید؟", a: "شیراز، ایران." },
  { q: "مقالات شما را کجا پیدا کنم؟", a: "در بخش پژوهش یا در گوگل اسکالر و ORCID." },
  { q: "چطور رزومه را دریافت کنم؟", a: "در بخش رزومه، فایل PDF را دانلود کنید." },
];

export default function FAQSection() {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="shell faq-layout">
        <div className="faq-aside" data-reveal>
          <p className="kicker">۰۶ / پرسش‌های متداول</p>
          <h2 id="faq-title" className="section-title">پرسشی دارید؟<br /><em>گفت‌وگو کنیم.</em></h2>
          <p className="faq-lead">برای همکاری پژوهشی به من ایمیل بزنید.</p>
          <a data-cursor-label="ببینید" className="faq-contact" href={`mailto:${profile.email}`}><span>ارسال ایمیل</span><ArrowUpRight size={18} /></a>
          <p className="faq-email">نشانی ایمیل من <a data-cursor-label="ببینید" href={`mailto:${profile.email}`}>{profile.email}</a></p>
        </div>
        <div className="faq-list" data-reveal>
          {faqs.map(({ q, a }, i) => (
            <details className="faq-item" key={q} open={i === 0}>
              <summary data-cursor-label="بخوانید"><span>{q}</span><Plus size={19} aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
