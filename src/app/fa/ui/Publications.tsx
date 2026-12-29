"use client";
import { useState } from "react";
import { works, studies, groups, topics, digits, github } from "../catalog";
type Work = (typeof works)[number];
function Citation({ p }: { p: Work }) {
  const [msg, set] = useState("");
  const cite =
    p.authors +
    " (" +
    p.year +
    "). " +
    p.title +
    ". " +
    p.venue +
    ". " +
    (p.url || "");
  const fields = {
    title: p.title,
    author: p.authors.split(", ").join(" and "),
    year: p.year,
    ...(p.kind === 0
      ? { journal: p.venue.split(",")[0], note: p.venue }
      : { note: p.venue }),
    doi: p.doi,
    url: p.url,
  };
  const bib =
    "@" +
    (p.kind === 0 ? "article" : "misc") +
    "{Dehghanian" +
    p.year +
    p.id +
    ",\n" +
    Object.entries(fields)
      .filter(([, v]) => v)
      .map(([k, v]) => "  " + k + " = {" + v + "}")
      .join(",\n") +
    "\n}";
  async function copy(s: string) {
    try {
      await navigator.clipboard.writeText(s);
      set("کپی شد");
    } catch {
      set(s);
    }
  }
  return (
    <article className="paper" id={"paper-" + p.id}>
      <div className="row meta">
        <b>{digits(p.year)}</b> · {groups[p.kind]} · {topics[p.topic]}
        {p.kind === 2 && " · شناسهٔ عمومی تأیید نشده"}
        {p.kind === 3 && " · آخرین وضعیت ثبت‌شده در رزومه، سال ارسال ۲۰۲۵"}
      </div>
      <div dir="ltr" lang="en">
        <h3>{p.url ? <a href={p.url}>{p.title}</a> : p.title}</h3>
        <p>
          {p.authors
            .split(/([SA]\. [AR]\. Dehghanian)/)
            .map((a, i) => (i % 2 ? <strong key={i}>{a}</strong> : a))}
        </p>
        <p>{p.venue}</p>
      </div>
      <div className="row actions">
        {p.url && (
          <a href={p.url} dir="ltr">
            {p.doi ? "DOI " + p.doi : "صفحهٔ ناشر"} ↗
          </a>
        )}
        {p.doi && <button onClick={() => copy(p.doi!)}>کپی DOI</button>}
        {p.id === "0-0" && (
          <a
            href={
              github +
              "Carbon-Aware-Machine-Learning-for-Energy-Efficient-Quantum-Data-Centers"
            }
          >
            مخزن پروژه
          </a>
        )}
        {p.id === "0-2" && (
          <a
            href={
              github +
              "-Machine-Learning-Driven-Global-Forecasting-of-Electricity-Generation-and-Consumption-"
            }
          >
            مخزن پروژه
          </a>
        )}
        {p.id === "1-1" && <a href={studies[0].link?.url}>فهرست چکیده‌ها</a>}
        {p.project !== undefined && (
          <a href={studies[p.project].path}>پروژهٔ مرتبط</a>
        )}
        <button onClick={() => copy(cite)}>کپی استناد</button>
        <a
          download={"citation-" + p.id + ".bib"}
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(bib)}
        >
          دانلود BibTeX
        </a>
        <a
          href={
            "mailto:ahmadrzdeh@gmail.com?subject=" +
            encodeURIComponent("PDF: " + p.title)
          }
        >
          درخواست PDF
        </a>
        <span role="status">{msg}</span>
      </div>
    </article>
  );
}
export default function Publications({ all = false }: { all?: boolean }) {
  const [kind, K] = useState("-1"),
    [topic, T] = useState("-1"),
    [order, O] = useState("new"),
    [more, M] = useState(all);
  const data = works.filter(
    (w) =>
      (+kind < 0 || w.kind === +kind) && (+topic < 0 || w.topic === +topic),
  );
  if (order === "old") data.reverse();
  return (
    <section id="publications" className="library">
      <div className="wrap">
        <small>۰۵ / آثار علمی</small>
        <div className="row split">
          {all ? (
            <h1>مقالات و دست‌نوشته‌ها</h1>
          ) : (
            <h2>مقالات و دست‌نوشته‌ها</h2>
          )}
          <a href="https://scholar.google.com/citations?user=di6JwXMAAAAJ">
            Google Scholar ↗
          </a>
        </div>
        <div className="row filters">
          {["همه", ...groups].map((g, i) => (
            <button
              key={g}
              aria-pressed={+kind === i - 1}
              onClick={() => K(String(i - 1))}
            >
              {g} ({digits(works.filter((w) => !i || w.kind === i - 1).length)})
            </button>
          ))}
          <select
            aria-label="حوزهٔ پژوهش"
            value={topic}
            onChange={(e) => T(e.target.value)}
          >
            <option value="-1">همهٔ حوزه‌ها</option>
            {topics.map((t, i) => (
              <option key={t} value={i}>
                {t}
              </option>
            ))}
          </select>
          <select
            aria-label="ترتیب سال"
            value={order}
            onChange={(e) => O(e.target.value)}
          >
            <option value="new">جدیدترین</option>
            <option value="old">قدیمی‌ترین</option>
          </select>
        </div>
        <small role="status">
          {data.length
            ? digits(data.length) + " اثر"
            : "اثری با این فیلترها پیدا نشد."}
        </small>
        {data
          .slice(0, more || +kind >= 0 || +topic >= 0 ? data.length : 4)
          .map((p) => (
            <Citation key={p.id} p={p} />
          ))}
        {!all && (
          <div className="row">
            {+kind < 0 && +topic < 0 && (
              <button className="btn" onClick={() => M(!more)}>
                {more ? "نمایش کمتر" : "نمایش همهٔ آثار"}
              </button>
            )}
            <a href="/fa/publications">صفحهٔ مستقل مقالات ←</a>
          </div>
        )}
      </div>
    </section>
  );
}
