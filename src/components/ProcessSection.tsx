import IdentityRail from "./IdentityRail";
import { ArrowDownRight, Blocks, Braces, ChartNoAxesCombined, Compass } from "lucide-react";

const steps = [
  { n: "01", title: "Frame the question", text: "Start with the research or product question, the context, and what a useful answer needs to explain.", Icon: Compass },
  { n: "02", title: "Structure the data", text: "Make inputs understandable, traceable, and ready for careful analysis.", Icon: Blocks },
  { n: "03", title: "Build the system", text: "Translate the method into software, experiments, and models that can be inspected.", Icon: Braces },
  { n: "04", title: "Validate the result", text: "Evaluate outputs, document decisions, and make the work easier to reproduce.", Icon: ChartNoAxesCombined },
];

export default function ProcessSection() {
  return (
    <section id="process" className="process-section" aria-labelledby="process-title">
      <IdentityRail />
      <div className="shell">
        <div className="process-heading" data-reveal>
          <div><p className="kicker">04 / Working method</p><h2 id="process-title" className="section-title">A clear process<br />for <em>complex questions.</em></h2></div>
          <p className="process-intro">From an initial question to a result that can be understood, tested, and revisited.</p>
        </div>
        <div className="process-grid">
          {steps.map(({ n, title, text, Icon }, index) => (
            <article className={`process-card process-card-${index + 1}`} key={n} data-reveal>
              <div className="process-card-top"><Icon size={34} strokeWidth={1.5} /><span>{n}</span></div>
              <h3>{title}</h3><p>{text}</p>
              <span className="process-card-arrow"><ArrowDownRight size={18} /></span>
            </article>
          ))}
          <div className="process-core" aria-hidden="true"><span>AD</span></div>
        </div>
      </div>
    </section>
  );
}
