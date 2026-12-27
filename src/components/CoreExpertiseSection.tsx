import { ArrowUpRight, Atom, BrainCircuit, ChartNoAxesCombined, CodeXml, Dna, Orbit } from "lucide-react";
import { expertise } from "@/data/expertise";

// The outlined symbols have no background and follow the existing icon system.
const expertiseIcons = [Atom, BrainCircuit, Dna, ChartNoAxesCombined, CodeXml, Orbit];

export default function CoreExpertiseSection() {
  return (
    <section id="expertise" className="block-section expertise" aria-labelledby="expertise-title">
      <div className="shell">
        <div className="expertise-intro" data-reveal>
          <div><p className="kicker">02 / Areas of work</p><h2 id="expertise-title" className="section-title">Research-led work.<br /><em>Practical engineering.</em></h2></div>
          <p className="expertise-summary">A mix of methods and tools for turning complex data and research questions into systems that can be tested and understood.</p>
        </div>
        <div className="expertise-list">
          {expertise.map(({ title, description, tools }, i) => {
            const Icon = expertiseIcons[i];
            return (
            <article className="expertise-row" key={title} data-reveal>
              <div className="expertise-index"><span className="expertise-number">{String(i + 1).padStart(2, "0")}.</span><Icon className="expertise-topic-icon" size={32} strokeWidth={1.45} aria-hidden="true" /></div>
              <div className="expertise-copy"><h3>{title}</h3><p>{description}</p><div className="expertise-tools">{tools.slice(0, 5).join(" · ")}</div></div>
              <ArrowUpRight className="expertise-arrow" size={20} aria-hidden="true" />
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
