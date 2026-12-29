import { ArrowUpRight, Plus } from "lucide-react";
import { profile } from "../content";

const faqs = [
  { q: "در چه زمینه‌هایی کار می‌کنید؟", a: "مهندسی نرم‌افزار و یادگیری ماشین، به‌ویژه بیوانفورماتیک، تحلیل بقای بیماران، محاسبات کوانتومی و تحلیل متن‌های مالی." },
  { q: "برای همکاری پژوهشی فرصت دارید؟", a: "بله. اگر پژوهش شما به یادگیری ماشین، تحلیل داده یا نرم‌افزار علمی مربوط است، شرح کوتاهی از مسئله و نوع همکاری را برایم بفرستید." },
  { q: "برای ساخت نمونهٔ اولیهٔ پژوهشی کمک می‌کنید؟", a: "بله. هدف پژوهش، داده‌های موجود و خروجی مورد انتظارتان را توضیح دهید تا دامنهٔ کار را بررسی کنیم." },
  { q: "کجا زندگی می‌کنید؟", a: "در شیراز زندگی می‌کنم. برای شروع گفت‌وگو، ایمیل بهترین راه ارتباط با من است." },
  { q: "مقالات شما را کجا پیدا کنم؟", a: "در بخش پژوهش، فهرست مقالات و وضعیت انتشارشان را می‌بینید. پیوندهای گوگل اسکالر و ORCID هم در پایین صفحه هستند." },
  { q: "چطور رزومه را دریافت کنم؟", a: "در بخش تحصیلات و تجربه‌ها روی «دریافت رزومهٔ انگلیسی» بزنید تا فایل PDF را دریافت کنید." },
];

export default function FAQSection() {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="shell faq-layout">
        <div className="faq-aside" data-reveal>
          <p className="kicker">۰۶ / پرسش‌های متداول</p>
          <h2 id="faq-title" className="section-title">پرسشی دارید؟<br /><em>گفت‌وگو کنیم.</em></h2>
          <p className="faq-lead">اینجا دربارهٔ پژوهش‌ها، همکاری و راه‌های ارتباط با من بیشتر بخوانید.</p>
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
