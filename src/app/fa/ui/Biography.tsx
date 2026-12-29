import IdentityRail from "./IdentityRail";
import Image from "next/image";
import { ArrowDownRight, MapPin } from "lucide-react";
import { profile } from "../content";

export default function Biography() {
  return (
    <section id="biography" className="block-section bio" aria-labelledby="bio-title">
      <IdentityRail />
      <div className="shell about-grid">
        <div className="bio-frame glass" data-reveal>
          <Image src="/ahmad2.png" alt="پرترهٔ سیاه‌وسفید احمدرضا دهقانیان"
            width={853} height={1280} sizes="(max-width: 760px) 90vw, (max-width: 1440px) 35vw, 470px" />
          <div className="bio-caption"><MapPin aria-hidden="true" size={16} />شیراز، ایران</div>
        </div>
        <div data-reveal>
          <p className="kicker">۰۱ / دربارهٔ من</p>
          <h2 className="section-title" id="bio-title">از پرسش پژوهشی تا<br /><em>نرم‌افزار کاربردی</em></h2>
          <div className="prose-copy">
            <p>من احمدرضا دهقانیان هستم، مهندس نرم‌افزار ساکن شیراز. در محیط حرفه‌ای با نام احمد دهقان و در مقالات علمی با نام <bdi lang="en">Seyed Ahmadreza Dehghanian</bdi> فعالیت می‌کنم.</p>
            <p>در پایان‌نامهٔ کارشناسی ارشد بررسی کردم که چگونه می‌توان از زبان محاوره‌ای پیام‌های تلگرام پاسخ‌هایی ساختاریافته برای پرسش‌های مالی استخراج کرد.</p>
            <p>کارشناسی مهندسی کامپیوتر و کارشناسی ارشد مهندسی نرم‌افزار دارم. برای ادامهٔ تحصیل در مقطع دکتری به کاربردهای هوش مصنوعی در محاسبات کوانتومی و زیست‌پزشکی علاقه‌مندم.</p>
          </div>
          <div className="founder-roles" aria-label="بنیان‌گذار">
            {profile.founderRoles.map(role => <span key={role}>{role}</span>)}
          </div>
          <a data-cursor-label="ببینید" className="text-link mt-6" href="#resume">تحصیلات و تجربه‌ها <ArrowDownRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
