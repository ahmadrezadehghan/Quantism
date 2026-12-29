"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { publications } from "../content";

export default function Publications() {
  const [index, setIndex] = useState(0);
  return (
    <div id="publications" className="papers" data-reveal>
      <h3 className="subheading">مقالات و دست‌نوشته‌ها</h3>
      <div role="group" aria-label="انتخاب وضعیت انتشار" className="filters">
        {publications.map(({ label, items }, i) => (
          <button data-cursor-label="ببینید" key={label} aria-pressed={index === i} aria-controls="papers-list" onClick={() => setIndex(i)}>
            {label} <span>{items.length}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" id="papers-list">
        <ul key={index} aria-label={publications[index].label}>
          {publications[index].items.map(({ year, title, venue, authors, url }) => (
            <li lang="en" dir="ltr" className="citation" key={title}>
              <span className="year">{year}</span>
              <div>
                <h4>{url ? (
                  <a data-cursor-label="ببینید" className="paper-link" href={url} target="_blank" rel="noopener noreferrer">
                    {title}<span className="sr-only"> (در زبانهٔ جدید باز می‌شود)</span>
                    <span className="paper-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
                  </a>
                ) : title}</h4>
                <p className="mt-2 text-sm font-medium text-forest">{venue}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-copy">{authors}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
