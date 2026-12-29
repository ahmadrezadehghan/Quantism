"use client";

import { useEffect } from "react";

// Site-wide reveals, local interactive surfaces and the original live HTML/CSS cursor.
export default function Effects() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.classList.remove("awaiting");
          observer.unobserve(target);
        }
      }
    }, { rootMargin: "0px 0px 28px" });

    if (!reduced.matches) {
      for (const el of reveals) {
        if (el.getBoundingClientRect().top > innerHeight) {
          el.classList.add("awaiting");
          observer.observe(el);
        }
      }
    }

    const resetScrollEffects = () => {
      if (reduced.matches) {
        observer.disconnect();
        reveals.forEach((el) => el.classList.remove("awaiting"));
      }
    };
    reduced.addEventListener("change", resetScrollEffects);

    const decorativeAnimations = Array.from(document.querySelectorAll<HTMLElement>(
      ".hero-bottom-ticker,.visual-orbit,.af-particle-field",
    ));
    const motionObserver = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle("motion-offscreen", !entry.isIntersecting);
    });
    for (const el of decorativeAnimations) motionObserver.observe(el);

    // Scope movement work to elements that actually need a light or magnetic
    // response. The cursor itself does not do any layout or geometry work.
    const magneticSelector = ".action,.nav-contact,.faq-contact,.profile-link";
    const surfaces = document.querySelectorAll<HTMLElement>(`[data-light],${magneticSelector}`);
    const cleanups: Array<() => void> = [];
    const resets: Array<() => void> = [];

    for (const el of surfaces) {
      const light = el.hasAttribute("data-light");
      const magnetic = el.matches(magneticSelector);
      let frame = 0;
      let x = 0;
      let y = 0;
      let bounds: DOMRect | null = null;
      let lastLight = "";
      let lastTranslation = "";

      function reset() {
        if (!frame && !bounds) return;
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        bounds = null;
        lastLight = "";
        lastTranslation = "";
        if (light) {
          el.style.removeProperty("--dx");
          el.style.removeProperty("--dy");
        }
        if (magnetic) el.style.translate = "";
      }

      function move(event: PointerEvent) {
        if (reduced.matches || !fine.matches || event.pointerType === "touch") return;
        x = event.clientX;
        y = event.clientY;
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          // Retain a stable hit-box while the element itself translates or tilts.
          // Avoid forced layout on every pointer event.
          const rect = bounds ?? (bounds = el.getBoundingClientRect());
          if (!rect.width || !rect.height) return;
          if (light) {
            const dx = ((x - rect.left) / rect.width - 0.5).toFixed(3);
            const dy = ((y - rect.top) / rect.height - 0.5).toFixed(3);
            const nextLight = `${dx}|${dy}`;
            if (lastLight !== nextLight) {
              lastLight = nextLight;
              el.style.setProperty("--dx", dx);
              el.style.setProperty("--dy", dy);
            }
          }
          if (magnetic) {
            const dx = Math.max(-5, Math.min(5, (x - rect.left - rect.width / 2) * 0.075));
            const dy = Math.max(-5, Math.min(5, (y - rect.top - rect.height / 2) * 0.075));
            const nextTranslation = `${dx.toFixed(2)}px ${dy.toFixed(2)}px`;
            if (lastTranslation !== nextTranslation) {
              lastTranslation = nextTranslation;
              el.style.translate = nextTranslation;
            }
          }
        });
      }

      el.addEventListener("pointermove", move, { passive: true });
      el.addEventListener("pointerleave", reset);
      resets.push(reset);
      cleanups.push(() => {
        reset();
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", reset);
      });
    }

    const resetSurfaces = () => resets.forEach(reset => reset());
    window.addEventListener("blur", resetSurfaces);
    window.addEventListener("scroll", resetSurfaces, { passive: true });
    window.addEventListener("resize", resetSurfaces, { passive: true });
    reduced.addEventListener("change", resetSurfaces);
    fine.addEventListener("change", resetSurfaces);

    // Restore the first custom cursor's HTML ring, dot and live text label,
    // but keep the immediate positioning and the trail-free implementation.
    const cursor = document.createElement("div");
    cursor.className = "ac-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = '<span class="ac-cursor-ring"></span><span class="ac-cursor-dot"></span><span class="ac-cursor-label"></span>';
    const label = cursor.querySelector<HTMLElement>(".ac-cursor-label")!;
    document.body.appendChild(cursor);

    const interactiveSelector = "a,button,summary,[role='button'],.project-card,.process-card";
    const nativeSelector = "input:not([type='button']):not([type='submit']):not([type='reset']),textarea,select,[contenteditable='true'],:disabled,dialog";
    let lastTarget: Element | null = null;
    let nativeZone = false;
    let visible = false;
    let hint = "";
    let enabled = document.documentElement.lang !== "fa" && fine.matches && !reduced.matches;
    let cursorFrame = 0;
    let pointerX = 0;
    let pointerY = 0;

    function setVisible(next: boolean) {
      if (visible === next) return;
      visible = next;
      cursor.classList.toggle("is-visible", next);
      document.documentElement.classList.toggle("has-ac-cursor", next);
    }

    function resetCursor() {
      if (cursorFrame) cancelAnimationFrame(cursorFrame);
      cursorFrame = 0;
      setVisible(false);
      cursor.classList.remove("is-hovering", "is-clicking");
      lastTarget = null;
      nativeZone = false;
      hint = "";
      label.textContent = "";
    }

    function updateCursorPreference() {
      enabled = document.documentElement.lang !== "fa" && fine.matches && !reduced.matches;
      resetCursor();
    }

    function moveCursor(event: PointerEvent) {
      if (!enabled || (event.pointerType !== "mouse" && event.pointerType !== "pen")) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target !== lastTarget) {
        lastTarget = target;
        nativeZone = Boolean(target?.closest(nativeSelector));
        const interactive = nativeZone ? null : target?.closest<HTMLElement>(interactiveSelector);
        const nextHint = interactive
          ? interactive.dataset.cursorLabel || (interactive.closest(".project,.project-card") ? "VIEW" : interactive.closest(".faq-item") ? "READ" : "OPEN")
          : "";
        if (hint !== nextHint) {
          hint = nextHint;
          label.textContent = hint;
          cursor.classList.toggle("is-hovering", Boolean(hint));
        }
      }
      if (nativeZone) {
        if (cursorFrame) cancelAnimationFrame(cursorFrame);
        cursorFrame = 0;
        setVisible(false);
        return;
      }
      // Never interpolate or ease movement. On high-polling-rate mice,
      // coalesce events into one compositor-position write per refresh.
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!visible) {
        cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
        setVisible(true);
      } else if (!cursorFrame) {
        cursorFrame = requestAnimationFrame(() => {
          cursorFrame = 0;
          cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
        });
      }
    }

    function pointerDown(event: PointerEvent) {
      if (visible && event.pointerType !== "touch") cursor.classList.add("is-clicking");
    }

    function pointerUp() {
      cursor.classList.remove("is-clicking");
    }

    document.addEventListener("pointermove", moveCursor, { passive: true });
    document.addEventListener("pointerdown", pointerDown, { passive: true });
    document.addEventListener("pointerup", pointerUp, { passive: true });
    document.addEventListener("pointercancel", resetCursor, { passive: true });
    document.documentElement.addEventListener("pointerleave", resetCursor);
    window.addEventListener("blur", resetCursor);
    reduced.addEventListener("change", updateCursorPreference);
    fine.addEventListener("change", updateCursorPreference);

    return () => {
      observer.disconnect();
      motionObserver.disconnect();
      decorativeAnimations.forEach(el => el.classList.remove("motion-offscreen"));
      reveals.forEach(el => el.classList.remove("awaiting"));
      reduced.removeEventListener("change", resetScrollEffects);
      reduced.removeEventListener("change", resetSurfaces);
      fine.removeEventListener("change", resetSurfaces);
      window.removeEventListener("blur", resetSurfaces);
      window.removeEventListener("scroll", resetSurfaces);
      window.removeEventListener("resize", resetSurfaces);
      cleanups.forEach(cleanup => cleanup());
      resetCursor();
      document.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerdown", pointerDown);
      document.removeEventListener("pointerup", pointerUp);
      document.removeEventListener("pointercancel", resetCursor);
      document.documentElement.removeEventListener("pointerleave", resetCursor);
      window.removeEventListener("blur", resetCursor);
      reduced.removeEventListener("change", updateCursorPreference);
      fine.removeEventListener("change", updateCursorPreference);
      cursor.remove();
    };
  }, []);
  return null;
}
