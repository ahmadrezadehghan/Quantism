import Link from "next/link";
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
            <p>من احمد دهقان هستم، مهندس نرم‌افزار در شیراز. مقاله‌هایم را با نام <bdi lang="en">Seyed Ahmadreza Dehghanian</bdi> منتشر می‌کنم.</p>
            <p>کوانتیسم را برای معرفی نرم‌افزارها و پژوهش‌هایم ساخته‌ام. از ساخت سامانهٔ پیشنهادگر در کارشناسی به تنظیم مدل‌های زبانی برای پرسش‌های مالی در کارشناسی ارشد رسیدم.</p>
            <p>در پژوهش‌های انرژی، تولید برق را پیش‌بینی می‌کردیم. اکنون در تحلیل سرطان، ارزیابی مدل‌های بقا با داده‌های ژنی و بالینی برایم اهمیت دارد. برای دکتری به هوش مصنوعی قابل اعتماد در زیست‌پزشکی و محاسبات کوانتومی علاقه دارم.</p>
          </div>
          <Link className="inline-block mt-5 underline underline-offset-4" href="/" hrefLang="en" lang="en" dir="ltr">English portfolio</Link>
          <div className="founder-roles" aria-label="بنیان‌گذار">
            {profile.founderRoles.map(role => <span key={role}>{role}</span>)}
          </div>
          <a data-cursor-label="ببینید" className="text-link mt-6" href="#resume">تحصیلات و تجربه‌ها <ArrowDownRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
