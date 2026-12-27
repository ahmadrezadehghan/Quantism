import Mark from "./Mark";

export default function VisualStatement() {
  return (
    <section className="visual-statement" aria-label="Software engineering and research identity">
      <div className="visual-statement-inner">
        <p className="visual-eyebrow">Ahmad Dehghan · Software Engineer & Research Scientist</p>
        <h2><span>MY RESEARCH</span><br /><strong>AI, QUANTUM</strong><br /><strong>&amp; BIOMEDICINE.</strong></h2>
        <div className="visual-orbit-wrap" aria-hidden="true">
          <div className="visual-orbit"><i /><i /><i /></div>
          <Mark className="visual-orbit-mark" />
        </div>
        <p className="visual-note">Building reliable software and reproducible machine learning for complex scientific questions.</p>
      </div>
    </section>
  );
}
