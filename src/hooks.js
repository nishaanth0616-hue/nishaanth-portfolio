import { useEffect, useRef, useState } from "react";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function useInView(threshold = 0.08) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
  useEffect(() => {
    const root = document.documentElement;
    const revealTargets = Array.from(
      document.querySelectorAll(".rise, .statements article, .tech, .project, .chapters li")
    );
    const hero = document.getElementById("home");
    const profile = document.getElementById("profile");
    const expertise = document.getElementById("expertise");
    const screen = document.getElementById("screen");
    const journey = document.getElementById("journey");
    const toolkitRows = Array.from(document.querySelectorAll(".toolkit-row"));
    const projectCards = Array.from(document.querySelectorAll(".project"));
    const chaptersList = document.querySelector(".chapters");
    const chapters = Array.from(document.querySelectorAll(".chapters li"));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
      chapters.forEach((el) => el.classList.add("is-active"));
      toolkitRows.forEach((el) => el.classList.add("is-current"));
      root.style.setProperty("--scroll-progress", "100%");
      root.style.setProperty("--scroll-ratio", "1");
      root.style.setProperty("--hero-p", "0");
      root.style.setProperty("--profile-p", "0.5");
      root.style.setProperty("--toolkit-p", "1");
      root.style.setProperty("--screen-p", "0.5");
      root.style.setProperty("--journey-p", "1");
      projectCards.forEach((card) => {
        card.style.setProperty("--card-p", "0");
        card.style.setProperty("--card-focus", "1");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -24px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));

    const revealVisibleNow = () => {
      const limit = window.innerHeight * 0.96;
      for (const el of revealTargets) {
        if (el.classList.contains("is-visible")) continue;
        if (el.getBoundingClientRect().top <= limit) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      }
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const ratio = maxScroll > 0 ? clamp(window.scrollY / maxScroll) : 0;

      root.style.setProperty("--scroll-ratio", ratio.toFixed(4));
      root.style.setProperty("--scroll-progress", `${(ratio * 100).toFixed(2)}%`);

      if (hero) {
        const r = hero.getBoundingClientRect();
        const heroP = clamp(-r.top / Math.max(1, r.height * 0.9));
        root.style.setProperty("--hero-p", heroP.toFixed(4));
      }

      if (profile) {
        const r = profile.getBoundingClientRect();
        const profileP = clamp((vh - r.top) / Math.max(1, vh + r.height));
        root.style.setProperty("--profile-p", profileP.toFixed(4));
      }

      if (expertise) {
        const r = expertise.getBoundingClientRect();
        const start = vh * 0.72;
        const toolkitP = clamp((start - r.top) / Math.max(1, r.height - vh * 0.35));
        root.style.setProperty("--toolkit-p", toolkitP.toFixed(4));
      }

      const focusY = vh * 0.48;
      let activeRow = null;
      let minDist = Infinity;
      for (const row of toolkitRows) {
        const r = row.getBoundingClientRect();
        if (r.bottom > vh * 0.14 && r.top < vh * 0.86) {
          const dist = Math.abs(r.top + r.height * 0.38 - focusY);
          if (dist < minDist) {
            minDist = dist;
            activeRow = row;
          }
        }
      }
      for (const row of toolkitRows) {
        row.classList.toggle("is-current", row === activeRow);
      }

      if (screen) {
        const r = screen.getBoundingClientRect();
        const screenP = clamp((vh - r.top) / Math.max(1, vh + r.height));
        root.style.setProperty("--screen-p", screenP.toFixed(4));
      }

      for (const card of projectCards) {
        const r = card.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const cardP = clamp((vh / 2 - center) / Math.max(1, vh * 0.75), -1, 1);
        const focus = clamp(1 - Math.abs(cardP) * 0.85);
        card.style.setProperty("--card-p", cardP.toFixed(4));
        card.style.setProperty("--card-focus", focus.toFixed(4));
      }

      if (chaptersList && chapters.length) {
        const listRect = chaptersList.getBoundingClientRect();
        const firstCircle = chapters[0].querySelector(":scope > span");
        const lastCircle = chapters[chapters.length - 1].querySelector(":scope > span");
        const firstTopLocal = firstCircle
          ? chapters[0].offsetTop + firstCircle.offsetTop + firstCircle.offsetHeight / 2
          : 47;
        const lastTopLocal = lastCircle
          ? chapters[chapters.length - 1].offsetTop + lastCircle.offsetTop + lastCircle.offsetHeight / 2
          : Math.max(firstTopLocal + 1, chaptersList.offsetHeight - 47);
        const trackSpan = Math.max(1, lastTopLocal - firstTopLocal);
        const wrap = chaptersList.parentElement;
        if (wrap) {
          wrap.style.setProperty("--track-top", `${firstTopLocal.toFixed(1)}px`);
          wrap.style.setProperty("--track-height", `${trackSpan.toFixed(1)}px`);
        }

        const firstY = listRect.top + firstTopLocal;
        const triggerY = vh * 0.62;
        const journeyP = clamp((triggerY - firstY) / trackSpan);
        root.style.setProperty("--journey-p", journeyP.toFixed(4));
        if (journey) journey.style.setProperty("--journey-p", journeyP.toFixed(4));

        chapters.forEach((chapter) => {
          const circle = chapter.querySelector(":scope > span");
          const cyLocal = circle
            ? chapter.offsetTop + circle.offsetTop + circle.offsetHeight / 2
            : chapter.offsetTop + 47;
          chapter.classList.toggle("is-active", listRect.top + cyLocal <= triggerY);
        });
      }

      revealVisibleNow();
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

export function useInteractivePointer() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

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
      lastEvent = event;
      if (frame) return;
      frame = requestAnimationFrame(process);
    };

    const onLeave = () => {
      if (activeSpot) activeSpot.classList.remove("is-spotted");
      resetTilt(activeTilt);
      resetMag(activeMag);
      activeSpot = null;
      activeTilt = null;
      activeMag = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
  }, []);
}
