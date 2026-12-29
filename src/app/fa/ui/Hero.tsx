import { cv } from "../catalog";
import Flow from "@/components/Flow";
import Image from "next/image";
import { ArrowDown, ArrowDownRight, FileText, MapPin } from "lucide-react";
import ProfileLinks from "./ProfileLinks";
import ShirazTime from "./ShirazTime";
import CharacterField from "./CharacterField";
import IdentityRail from "./IdentityRail";

function HeroPortrait() {
  return (
    <div className="hero-portrait" aria-label="تصویر احمد دهقان">
      <Image
        src="/ahmad.jpg"
        alt="احمد دهقان"
        fill
        priority
        sizes="(max-width: 760px) 100vw, 52vw"
        className="hero-portrait-image"
      />
      <div className="hero-particle-field" aria-hidden="true" />
      <div className="hero-image-caption"><span className="hero-caption-dot" /> احمد دهقان <span>·</span> شیراز، ایران</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" tabIndex={-1} aria-labelledby="name" className="hero relative isolate">
      <div className="hero-grid-texture" aria-hidden="true" />
      <CharacterField />
      <Flow />
      <IdentityRail hero />
      <div className="shell hero-inner">
        <div className="hero-composition">
          <div className="intro">
            <p className="role enter">
              <span aria-hidden="true" className="signal" />
              <span>مهندسی نرم‌افزار</span><span className="slash">·</span><span>یادگیری ماشین</span><span className="slash">·</span><span>پژوهش</span>
            </p>
            <h1 id="name">
              <span className="hero-title-muted">سید احمدرضا دهقانیان</span>
            </h1>
            <div className="job">
              <span className="hero-title-strong">مهندس نرم‌افزار و</span>
              <span className="hero-title-strong">پژوهشگر هوش مصنوعی،</span>
              <span className="hero-title-strong">کوانتوم و زیست‌پزشکی</span>
            </div>
            <p className="hero-summary enter">
              برای تحلیل داده‌های سرطان، پاسخ‌گویی به پرسش‌های مالی و شبیه‌سازی مدارهای کوانتومی، مدل و نرم‌افزار می‌سازم.
            </p>
            <div className="hero-actions enter">
              <a data-cursor-label="ببینید" href="#research" data-light className="action primary">
                مشاهدهٔ پروژه‌ها <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a data-cursor-label="ببینید" href={cv} download data-light className="action secondary">
                <FileText size={17} aria-hidden="true" /> دانلود رزومهٔ فارسی <ArrowDownRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <HeroPortrait />
        </div>
        <div className="hero-foot enter">
          <ProfileLinks compact />
          <a data-cursor-label="ببینید" href="#biography" className="scroll-cue">
            <span className="scroll-icon"><ArrowDown size={15} aria-hidden="true" /></span>
            بیشتر بخوانید
          </a>
          <div className="location"><MapPin aria-hidden="true" size={15} /> شیراز، ایران <ShirazTime /></div>
        </div>
      </div>
    </section>
  );
}
