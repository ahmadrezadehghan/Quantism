import { ArrowUpRight, Plus } from "lucide-react";
import { profile } from "../content";

const faqs = [
 {q:"برای پیشنهاد همکاری چه اطلاعاتی لازم است؟",a:"خلاصهٔ مسئله، زمان‌بندی و نقش پیشنهادی من را بفرستید. برای داده‌های حساس فقط ساختار داده را توضیح دهید."},
 {q:"کدام کدها در دسترس‌اند؟",a:<a className="underline" href="https://github.com/ahmadrezadehghan/Gastric_Cancer">کد تحلیل سرطان معده در گیت‌هاب</a>},
 {q:"برای نگارش مشترک مقاله از کجا شروع کنیم؟",a:"پرسش پژوهش، مرحلهٔ فعلی مقاله و نوع تحلیل موردنیاز را بفرستید تا امکان مشارکت را بررسی کنم."},
 {q:"چطور به مقالات و ارجاع‌ها دسترسی پیدا کنم؟",a:<a className="underline" href="/fa/publications">فهرست کامل آثار و دانلود BibTeX</a>},
];
export default function FAQSection() {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="shell faq-layout">
        <div className="faq-aside" data-reveal>
          <p className="kicker">۰۷ / پرسش‌های متداول</p>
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
