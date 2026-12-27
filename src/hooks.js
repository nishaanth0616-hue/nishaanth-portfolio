import { useEffect, useRef, useState } from "react";

import { startScrollMotion } from "./motion";

export function useInView(threshold = 0.08) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: Math.min(threshold, 0.05), rootMargin: "0px 0px -32px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, shown];
}

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] || "home");
  const key = ids.join(",");

  useEffect(() => {
    const sectionIds = key.split(",").filter(Boolean);
    const nodes = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!nodes.length) return;

    let frame = 0;
    const pickActive = () => {
      frame = 0;
      const anchor = window.innerHeight * 0.42;
      let current = sectionIds[0];

      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= anchor) current = node.id;
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(pickActive);
    };

    pickActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key]);

  return active;
}

export function useScrollAnimations() {
  useEffect(() => startScrollMotion(), []);
}
export function useInteractivePointer() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const spotSelector = ".statements article, .tech, .project, .note";
    const tiltSelector = ".project, .workspace";
    const magSelector = ".btn-primary";

    let activeSpot = null;
    let activeTilt = null;
    let activeMag = null;
    let frame = 0;
    let lastEvent = null;

    const resetTilt = (el) => {
      if (!el) return;
      el.classList.remove("is-tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    const resetMag = (el) => {
      if (!el) return;
      el.style.setProperty("--mag-x", "0px");
      el.style.setProperty("--mag-y", "0px");
    };

    const process = () => {
      frame = 0;
      const event = lastEvent;
      if (!event) return;

      const target = event.target instanceof Element ? event.target : null;

      const spot = target ? target.closest(spotSelector) : null;
      if (activeSpot && activeSpot !== spot) activeSpot.classList.remove("is-spotted");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${(event.clientX - r.left).toFixed(1)}px`);
        spot.style.setProperty("--my", `${(event.clientY - r.top).toFixed(1)}px`);
        spot.classList.add("is-spotted");
      }
      activeSpot = spot;

      const tilt = target ? target.closest(tiltSelector) : null;
      if (activeTilt && activeTilt !== tilt) resetTilt(activeTilt);
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const nx = (event.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (event.clientY - r.top) / Math.max(1, r.height) - 0.5;
        const strength = tilt.classList.contains("project") ? 3.2 : 5;
        tilt.classList.add("is-tilting");
        tilt.style.setProperty("--rx", `${(-ny * strength).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(nx * strength).toFixed(2)}deg`);
      }
      activeTilt = tilt;

      const mag = target ? target.closest(magSelector) : null;
      if (activeMag && activeMag !== mag) resetMag(activeMag);
      if (mag) {
        const r = mag.getBoundingClientRect();
        const mx = (event.clientX - (r.left + r.width / 2)) * 0.16;
        const my = (event.clientY - (r.top + r.height / 2)) * 0.2;
        mag.style.setProperty("--mag-x", `${mx.toFixed(1)}px`);
        mag.style.setProperty("--mag-y", `${my.toFixed(1)}px`);
      }
      activeMag = mag;
    };

    const onMove = (event) => {
      if (!fine.matches || reduce.matches) return;
      lastEvent = event;
      if (frame) return;
      frame = requestAnimationFrame(process);
    };

    const onLeave = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastEvent = null;
      if (activeSpot) activeSpot.classList.remove("is-spotted");
      resetTilt(activeTilt);
      resetMag(activeMag);
      activeSpot = null;
      activeTilt = null;
      activeMag = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    reduce.addEventListener("change", onLeave);
    fine.addEventListener("change", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      reduce.removeEventListener("change", onLeave);
      fine.removeEventListener("change", onLeave);
      onLeave();
    };
  }, []);
}
