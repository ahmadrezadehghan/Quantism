import IdentityRail from "./IdentityRail";
import Image from "next/image";
import { ArrowDownRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

export default function Biography() {
  return (
    <section id="biography" className="block-section bio" aria-labelledby="bio-title">
      <IdentityRail />
      <div className="shell about-grid">
        <div className="bio-frame glass" data-reveal>
          <Image src="/ahmad2.png" alt="Ahmad Dehghan adjusting his cuff in a black-and-white portrait"
            width={853} height={1280} sizes="(max-width: 760px) 90vw, (max-width: 1440px) 35vw, 470px" />
          <div className="bio-caption"><MapPin aria-hidden="true" size={16} />Shiraz, Iran</div>
        </div>
        <div data-reveal>
          <p className="kicker">01 / About me</p>
          <h2 className="section-title" id="bio-title">From a research question<br className="hidden xl:block" /> to <em>working software.</em></h2>
          <div className="prose-copy">
            <p>
              I’m Ahmad Dehghan, a software engineer based in Shiraz. I publish as {profile.academicName}.
              In my master’s research, I studied how to get structured answers to financial questions
              from the informal language of Telegram posts.
            </p>
            <p>
              My research spans quantum machine learning and algorithms, multi-omics analysis for
              cancer prognosis, and language-model methods for structured question answering. I aim
              to make each result traceable to its data, assumptions, and computational experiment.
            </p>
            <p>
              I hold an M.Sc. in Software Engineering and a B.Sc. in Computer Engineering. I am interested in PhD research on
              reliable, practical AI, particularly quantum AI and biomedical applications.
            </p>
          </div>
          <a href="/fa" lang="fa" dir="rtl" hrefLang="fa" className="inline-block mt-5 underline underline-offset-4">
            معرفی فارسی سید احمدرضا دهقانیان
          </a>
          <div className="founder-roles" aria-label="Founder roles">
            {profile.founderRoles.map(role => <span key={role}>{role}</span>)}
          </div>
          <a className="text-link mt-6" href="#resume">Education and experience <ArrowDownRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
