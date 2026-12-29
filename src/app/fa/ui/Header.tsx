"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Mark from "@/components/Mark";
import { Pause, Play } from "lucide-react";
const links = [
  ["top", "خانه"],
  ["research", "پروژه‌ها"],
  ["biography", "دربارهٔ من"],
  ["expertise", "تخصص‌ها"],
  ["publications", "مقالات"],
  ["resume", "رزومه"],
];
export default function Header() {
  const [active, set] = useState("top"),
    [paused, toggle] = useState(false);
  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)!);
    function update() {
      set(
        window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 4
          ? "contact"
          : sections.filter((el) => el.getBoundingClientRect().top <= 120).pop()
              ?.id || "top",
      );
    }
    const pause = document.querySelector<HTMLInputElement>("footer input");
    const sync = () => toggle(!!pause?.checked);
    pause?.addEventListener("change", sync);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      pause?.removeEventListener("change", sync);
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="#top" aria-label="احمد دهقان، خانه">
          <Mark />
          Quantism
        </a>
        <nav aria-label="بخش‌های صفحه">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <Link href="/" lang="en" hrefLang="en" aria-label="English portfolio">
          EN
        </Link>
        <label className="motion" title={paused ? "پخش حرکت" : "توقف حرکت"}>
          <input
            type="checkbox"
            checked={paused}
            aria-label="توقف حرکت"
            onChange={(e) => {
              toggle(e.target.checked);
              document.querySelector<HTMLInputElement>("footer input")?.click();
            }}
          />
          {paused ? <Play /> : <Pause />}
        </label>
        <a
          className="btn"
          aria-current={active === "contact" ? "location" : undefined}
          href="#contact"
        >
          ارتباط با من
        </a>
      </div>
    </header>
  );
}
