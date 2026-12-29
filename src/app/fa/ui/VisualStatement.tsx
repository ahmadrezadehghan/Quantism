import { publications } from "../content";
import { digits } from "../catalog";
import Mark from "@/components/Mark";

export default function VisualStatement() {
  return (
    <section className="visual-statement" aria-label="حوزه‌های پژوهش">
      <div className="visual-statement-inner">
        <p className="visual-eyebrow">احمد دهقان · مهندس نرم‌افزار و پژوهشگر</p>
        <h2><span>پژوهش من</span><br /><strong>هوش مصنوعی،</strong><br /><strong>کوانتوم و زیست‌پزشکی</strong></h2>
        <div className="visual-orbit-wrap" aria-hidden="true">
          <div className="visual-orbit"><i /><i /><i /></div>
          <Mark className="visual-orbit-mark" />
        </div>
        <p className="visual-note"><a href="#publications">{digits(publications[0].items.length)} مقالهٔ داوری‌شده · {digits(publications[1].items.length)} اثر همایشی · مشاهدهٔ آثار ←</a></p>
      </div>
    </section>
  );
}
