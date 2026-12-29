"use client";

import { useEffect, useRef } from "react";
import "./flow.css";

export default function Flow() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      node.classList.toggle("flow-visible", entry.isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className="flow" aria-hidden="true">
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="silk" x1="0" y1="0" x2="1" y2=".3">
            <stop stopColor="var(--silk-a)" />
            <stop offset=".42" stopColor="var(--silk-b)" />
            <stop offset=".72" stopColor="var(--silk-c)" />
            <stop offset="1" stopColor="var(--silk-a)" />
          </linearGradient>
          <path id="arc" d="M-100 36 C350 345 730 2 1000 118 S1430 247 1580 36" pathLength="1000" />
        </defs>
        <g className="silk-back">
          <path d="M-100 22 C390 304 850 -40 1170 134 Q1370 230 1580 5 V325 H-100Z" fill="url(#silk)" opacity=".65" />
          <path d="M-100 159 Q200 -24 640 156 T1580 30 V330 H-100Z" fill="url(#silk)" opacity=".7" />
        </g>
        <g className="silk-front">
          <path d="M-100 36 C350 345 730 2 1000 118 S1430 247 1580 36 V310 H-100Z" fill="url(#silk)" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M-100 ${36+i*10} C350 ${345-i*13} 730 ${2+i*18} 1000 ${118+i*5} S1430 ${247-i*12} 1580 ${36+i*9}`}
              stroke="white" strokeWidth=".85" opacity=".45" />
          ))}
          <use href="#arc" stroke="white" strokeWidth="2" strokeDasharray="80 920" className="silk-light" />
        </g>
      </svg>
    </div>
  );
}
