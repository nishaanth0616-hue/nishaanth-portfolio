const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const setProgress = (node, property, value) => node?.style.setProperty(property, value.toFixed(4));

// Use layout coordinates, excluding the transforms being animated.
function layoutTop(node) {
  let top = 0;
  for (let current = node; current; current = current.offsetParent) top += current.offsetTop;
  return top;
}

export function startScrollMotion() {
  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const targets = [...document.querySelectorAll(".rise, .tech, .section-heading")];
  const sections = [...document.querySelectorAll("main section")];
  const rows = [...document.querySelectorAll(".toolkit-row")];
  const cards = [...document.querySelectorAll(".project")];
  const chapters = [...document.querySelectorAll(".chapters li")];
  const chapterWrap = document.querySelector(".chapters-wrap");
  const projectLinks = [...document.querySelectorAll(".work-index a")];
  const progressBar = document.querySelector(".scroll-progress");
  const geometry = new Map();
  let observer;
  let frame = 0;
  let dirty = true;
  let disposed = false;
  let viewport = 1;
  let maxScroll = 1;
  let trackStart = 0;
  let trackHeight = 1;

  const reveal = (node) => {
    node.classList.add("is-visible");
    observer?.unobserve(node);
  };

  function measure() {
    viewport = window.innerHeight || 1;
    maxScroll = Math.max(1, root.scrollHeight - viewport);
    for (const node of [...sections, ...rows, ...cards, ...chapters]) {
      geometry.set(node, { top: layoutTop(node), height: node.offsetHeight });
    }
    const circles = chapters.map((chapter) => chapter.querySelector(":scope > span"));
    if (circles.length) {
      trackStart = layoutTop(circles[0]) + circles[0].offsetHeight / 2;
      const last = circles.at(-1);
      trackHeight = Math.max(1, layoutTop(last) + last.offsetHeight / 2 - trackStart);
      chapterWrap.style.setProperty("--track-top", `${trackStart - layoutTop(chapterWrap)}px`);
      chapterWrap.style.setProperty("--track-height", `${trackHeight}px`);
    }
    dirty = false;
  }

  function update() {
    frame = 0;
    if (disposed) return;
    if (dirty) measure();
    const y = window.scrollY;
    setProgress(progressBar, "--scroll-ratio", clamp(y / maxScroll));

    let activeRow;
    let rowDistance = Infinity;
    for (const row of rows) {
      const { top, height } = geometry.get(row);
      const distance = Math.abs(top + height * 0.38 - y - viewport * 0.48);
      if (top + height > y + viewport * 0.14 && top < y + viewport * 0.86 && distance < rowDistance) {
        activeRow = row;
        rowDistance = distance;
      }
    }
    rows.forEach((row) => row.classList.toggle("is-current", row === activeRow));

    let activeCard;
    let cardDistance = Infinity;
    for (const card of cards) {
      const { top, height } = geometry.get(card);
      const distance = Math.abs(top + height / 2 - y - viewport / 2);
      if (distance < cardDistance) {
        activeCard = card;
        cardDistance = distance;
      }
      if (!preference.matches) {
        const p = clamp((y + viewport / 2 - top - height / 2) / (viewport * 0.75), -1, 1);
        setProgress(card, "--card-p", p);
        setProgress(card, "--card-focus", clamp(1 - Math.abs(p) * 0.85));
      }
    }
    projectLinks.forEach((link) => {
      if (link.hash === `#${activeCard?.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });

    const trigger = y + viewport * 0.62;
    setProgress(chapterWrap, "--journey-p", preference.matches ? 1 : clamp((trigger - trackStart) / trackHeight));
    chapters.forEach((chapter) => {
      chapter.classList.toggle("is-active", geometry.get(chapter).top + 47 <= trigger);
    });

    if (preference.matches) return;
    for (const section of sections) {
      const { top, height } = geometry.get(section);
      const p = clamp((y + viewport - top) / (viewport + height));
      switch (section.id) {
        case "home": setProgress(section, "--hero-p", clamp((y - top) / (height * 0.9))); break;
        case "profile": setProgress(section, "--profile-p", p); break;
        case "expertise": setProgress(section, "--toolkit-p", clamp((y + viewport * 0.72 - top) / Math.max(1, height - viewport * 0.35))); break;
        case "screen": setProgress(section, "--screen-p", p); break;
      }
    }
  }

  function schedule() {
    if (!frame && !disposed) frame = requestAnimationFrame(update);
  }
  function refresh() {
    dirty = true;
    schedule();
  }
  function configure() {
    observer?.disconnect();
    root.classList.toggle("motion-ready", !preference.matches && "IntersectionObserver" in window);
    if (preference.matches || !("IntersectionObserver" in window)) {
      targets.forEach(reveal);
    } else {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) reveal(entry.target); });
      }, { threshold: 0, rootMargin: "0px 0px -36px 0px" });
      targets.forEach((target) => {
        // Also reveal content above a restored scroll position.
        if (layoutTop(target) < window.scrollY + window.innerHeight - 36) reveal(target);
        else if (!target.classList.contains("is-visible")) observer.observe(target);
      });
    }
    refresh();
  }
  function onFocus(event) {
    for (const target of targets) {
      if (target.contains(event.target)) reveal(target);
    }
  }

  configure();
  const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(refresh) : null;
  resizeObserver?.observe(document.body);
  document.fonts?.ready.then(() => { if (!disposed) refresh(); });
  preference.addEventListener("change", configure);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", refresh);
  window.addEventListener("pageshow", refresh);
  document.addEventListener("focusin", onFocus);

  return () => {
    disposed = true;
    observer?.disconnect();
    resizeObserver?.disconnect();
    cancelAnimationFrame(frame);
    preference.removeEventListener("change", configure);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", refresh);
    window.removeEventListener("pageshow", refresh);
    document.removeEventListener("focusin", onFocus);
    root.classList.remove("motion-ready");
  };
}
