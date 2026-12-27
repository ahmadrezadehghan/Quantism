import { ArrowUpRight, Plus } from "lucide-react";
import { profile } from "@/data/profile";

const faqs = [
  { q: "What kind of work do you focus on?", a: "My work sits at the intersection of software engineering and machine learning research, including bioinformatics, cancer survival analysis, quantum computing, and financial text analysis." },
  { q: "Are you open to research collaborations?", a: "Yes. If you have a research question involving machine learning, data analysis, or research software, send me a short description of the problem and the collaboration you have in mind." },
  { q: "Can you help build a research prototype?", a: "I work on software that supports experiments and makes results easier to inspect and reproduce. Share the research goal, available data, and intended outcome so we can assess the scope." },
  { q: "Where are you based?", a: "I am based in Shiraz, Iran. For an initial conversation, email is the easiest way to get in touch." },
  { q: "Where can I find your publications and academic profiles?", a: "You can find publication information in the Research section and follow the ORCID, Google Scholar, and LinkedIn links in the footer." },
  { q: "How can I get your résumé?", a: "Use the résumé download link in the Education & experience section." },
];

export default function FAQSection() {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="shell faq-layout">
        <div className="faq-aside" data-reveal>
          <p className="kicker">A few answers</p>
          <h2 id="faq-title" className="section-title">Still have<br />questions? <em>Let&apos;s talk.</em></h2>
          <p className="faq-lead">A little more context about my work, research, and getting in touch.</p>
          <a className="faq-contact" href={`mailto:${profile.email}`}><span>Send me an email</span><ArrowUpRight size={18} /></a>
          <p className="faq-email">Or write directly to <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        </div>
        <div className="faq-list" data-reveal>
          {faqs.map(({ q, a }, i) => (
            <details className="faq-item" key={q} open={i === 0}>
              <summary><span>{q}</span><Plus size={19} aria-hidden="true" /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
