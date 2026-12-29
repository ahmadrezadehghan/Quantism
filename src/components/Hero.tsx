import Flow from "./Flow";
import Image from "next/image";
import { ArrowDown, ArrowDownRight, FileText, MapPin } from "lucide-react";
import ProfileLinks from "./ProfileLinks";
import ShirazTime from "./ShirazTime";
import CharacterField from "./CharacterField";
import IdentityRail from "./IdentityRail";

function HeroPortrait() {
  return (
    <div className="hero-portrait" aria-label="Portrait of Ahmad Dehghan">
      <Image
        src="/ahmad.jpg"
        alt="Ahmad Dehghan"
        fill
        priority
        sizes="(max-width: 760px) 100vw, 52vw"
        className="hero-portrait-image"
      />
      <div className="hero-particle-field" aria-hidden="true" />
      <div className="hero-image-caption"><span className="hero-caption-dot" /> Ahmad Dehghan <span>·</span> Shiraz, Iran</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" aria-labelledby="name" className="hero relative isolate">
      <div className="hero-grid-texture" aria-hidden="true" />
      <CharacterField />
      <Flow />
      <IdentityRail hero />
      <div className="shell hero-inner">
        <div className="hero-composition">
          <div className="intro">
            <p className="role enter">
              <span aria-hidden="true" className="signal" />
              <span>Software engineering</span><span className="slash">·</span><span>Machine learning</span><span className="slash">·</span><span>Research science</span>
            </p>
            <p className="hero-promise">From a research question to <em>working software.</em></p>
            <h1 id="name" aria-label="Ahmadreza Dehghanian — Software Engineer and Research Scientist">
              <span className="hero-title-muted">Software engineer</span>
              <span className="hero-title-strong">&amp; research scientist</span>
              <span className="hero-title-strong">working across AI,</span>
              <span className="hero-title-strong">quantum &amp; biomedicine.</span>
            </h1>
            <p className="hero-summary enter">
              M.Sc. in Software Engineering, researching quantum machine learning, cancer data analysis, and LLM-based question answering — with a focus on reliable, reproducible AI.
            </p>
            <div className="hero-actions enter">
              <a href="#research" data-light className="action primary">
                Explore my work <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a href="#resume" data-light className="action secondary">
                <FileText size={17} aria-hidden="true" /> View résumé <ArrowDownRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <HeroPortrait />
        </div>
        <div className="hero-foot enter">
          <ProfileLinks compact />
          <a href="#biography" className="scroll-cue">
            <span className="scroll-icon"><ArrowDown size={15} aria-hidden="true" /></span>
            Scroll to explore
          </a>
          <div className="location"><MapPin aria-hidden="true" size={15} /> Shiraz, Iran <ShirazTime /></div>
        </div>
      </div>
      <div className="hero-bottom-ticker" aria-hidden="true">
        <span>SOFTWARE ENGINEERING&nbsp; · &nbsp;MACHINE LEARNING&nbsp; · &nbsp;COMPUTATIONAL RESEARCH&nbsp; · &nbsp;</span>
        <span>SOFTWARE ENGINEERING&nbsp; · &nbsp;MACHINE LEARNING&nbsp; · &nbsp;COMPUTATIONAL RESEARCH&nbsp; · &nbsp;</span>
      </div>
    </section>
  );
}
