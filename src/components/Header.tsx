"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import Mark from "./Mark";

const links = [
  { id: "top", label: "Home" },
  { id: "biography", label: "About" },
  { id: "expertise", label: "Services" },
  { id: "process", label: "Process" },
  { id: "research", label: "Research" },
  { id: "resume", label: "Résumé" },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Contact" },
];
const easing = [0.22, 0.75, 0.22, 1] as const;

export default function Header() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)!);
    let frame = 0;
    function update() {
      frame = 0;
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      const current = sections.filter(section => section.getBoundingClientRect().top <= Math.max(128, innerHeight * 0.32)).pop();
      setActive(bottom ? "contact" : (current?.id ?? "top"));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        button.current?.focus();
      }
    };
    const wide = matchMedia("(min-width: 900px)");
    wide.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      wide.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header ref={header} className="mast fixed z-50">
        <div className="nav-glass flex items-center justify-between rounded-full">
          <a href="#top" aria-label="Ahmad Dehghan, home" className="brand" onClick={() => setOpen(false)}>
            <Mark className="w-[48px] sm:w-[55px]" />
          </a>
          <nav aria-label="Main" className="nav-main hidden min-[900px]:flex">
            {links.slice(0, -1).map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className="nav-link">
                {active === id && (
                  <motion.span className="nav-lens" layoutId="current-link"
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }} />
                )}
                <span className="relative">{label}</span>
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a className="action primary nav-contact" aria-current={active === "contact" ? "location" : undefined}
              onClick={() => setOpen(false)} href="#contact">
              Get in touch <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <button ref={button} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
              aria-controls={open ? "mobile-nav" : undefined}
              className="hamburger min-[900px]:hidden" onClick={() => setOpen(!open)}><span /><span /></button>
          </div>
        </div>
        <div className="nav-meta" aria-label="Location and availability">
          <span>SHIRAZ, IRAN <i /> UTC +03:30</span>
          <span><b /> RESEARCH-LED · ENGINEERING-FOCUSED</span>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav id="mobile-nav" aria-label="Mobile"
              className="nav-glass mobile-menu absolute inset-x-0 mt-2 grid p-2 min-[900px]:hidden"
              initial={{ opacity: 0, y: -10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: reduced ? 0 : 0.24, ease: easing }}>
              {links.map(({ id, label }, i) => (
                <motion.a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
                  onClick={() => setOpen(false)} className="flex items-center justify-between rounded-2xl px-5 py-3 font-medium"
                  initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : 0.18, delay: reduced ? 0 : i * 0.03 }}>
                  {label}<ArrowUpRight aria-hidden="true" size={16} />
                </motion.a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
