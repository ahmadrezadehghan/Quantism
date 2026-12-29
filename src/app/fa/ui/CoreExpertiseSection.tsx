import { studies } from "../catalog";
import { ArrowUpRight, Atom, BrainCircuit, ChartNoAxesCombined, CodeXml, Dna, Orbit } from "lucide-react";
import { expertise } from "../content";

// The outlined symbols have no background and follow the existing icon system.
const expertiseIcons = [Atom, BrainCircuit, Dna, ChartNoAxesCombined, CodeXml, Orbit];

export default function CoreExpertiseSection() {
  return (
    <section id="expertise" className="block-section expertise" aria-labelledby="expertise-title">
      <div className="shell">
        <div className="expertise-intro" data-reveal>
          <div><p className="kicker">۰۲ / تخصص‌ها</p><h2 id="expertise-title" className="section-title">حوزه‌های پژوهش<br /><em>و تخصص‌های فنی</em></h2></div>
          <p className="expertise-summary">برای هر پرسش، روش تحلیل و ابزار مناسب را انتخاب می‌کنم.</p>
        </div>
        <div className="expertise-list">
          {expertise.map(({ title, description, tools }, i) => {
            const Icon = expertiseIcons[i];
            return (
            <a id={"skill-"+i} href={studies[[1,2,0,0,2,1][i]].path} className="expertise-row" key={title} data-reveal>
              <div className="expertise-index"><span className="expertise-number">{(i + 1).toLocaleString("fa-IR", { minimumIntegerDigits: 2 })}.</span><Icon className="expertise-topic-icon" size={32} strokeWidth={1.45} aria-hidden="true" /></div>
              <div className="expertise-copy"><h3>{title}</h3><p>{description}</p><div className="expertise-tools">{tools.slice(0, 5).join(" · ")}</div></div>
              <ArrowUpRight className="expertise-arrow" size={20} aria-hidden="true" />
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
