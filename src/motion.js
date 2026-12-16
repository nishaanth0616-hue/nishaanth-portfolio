import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

export function startMotion() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return () => {};

  let lenis;
  try {
    lenis = new Lenis({
      duration: 1.12,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.05,
    });
  } catch (error) {
    document.documentElement.classList.remove("motion");
    console.error(error);
    return () => {};
  }

  lenis.on("scroll", ScrollTrigger.update);

  const onTick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  const onAnchor = (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href");
    if (!id || id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -76, duration: 1.15 });
    if (history.pushState) history.pushState(null, "", id);
  };
  document.addEventListener("click", onAnchor);

  const lockObserver = new MutationObserver(() => {
    if (document.body.classList.contains("locked")) lenis.stop();
    else lenis.start();
  });
  lockObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });

  let onMove;
  let onLeave;

  const ctx = gsap.context(() => {
    const hero = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.28 });
    hero
      .fromTo(".hero .eyebrow", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
      .fromTo(
        ".hero h1 span",
        { y: 58, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, stagger: 0.1 },
        "-=0.35"
      )
      .fromTo(".hero .lede", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.55")
      .fromTo(".hero .actions", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.45")
      .fromTo(
        ".hero .signals li",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.06 },
        "-=0.4"
      )
      .fromTo(".scroll-ind", { opacity: 0 }, { opacity: 1, duration: 0.55 }, "-=0.2");

    gsap.to(".hero-bg-video, .hero-bg .film-fallback", {
      yPercent: 16,
      scale: 1.14,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.to(".hero-copy", {
      y: -64,
      opacity: 0.25,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "center top",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.utils
      .toArray(".rise")
      .filter((el) => !el.classList.contains("rise-media") && !el.classList.contains("project"))
      .forEach((el) => {
        gsap.fromTo(
          el,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: el.classList.contains("delay") ? 0.12 : 0,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });

    gsap.utils.toArray(".rise-media").forEach((el) => {
      const media = el.querySelector("img, video");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 86%" },
      });
      tl.fromTo(
        el,
        { y: 50, opacity: 0, clipPath: "inset(8% 6% 8% 6%)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.15,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      if (media) {
        tl.fromTo(
          media,
          { scale: 1.16 },
          { scale: 1, duration: 1.35, ease: "power3.out", clearProps: "transform" },
          0
        );
      }
    });

    gsap.utils.toArray(".project").forEach((el, index) => {
      gsap.fromTo(
        el,
        { x: index % 2 === 0 ? -56 : 56, y: 32, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 84%" },
        }
      );
    });

    const line = document.querySelector(".chapters-line");
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".chapters",
            start: "top 72%",
            end: "bottom 62%",
            scrub: 0.55,
          },
        }
      );
    }

    gsap.fromTo(
      ".env-media",
      { opacity: 0.4 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".environment",
          start: "top 75%",
          end: "top 25%",
          scrub: true,
        },
      }
    );

    gsap.fromTo(
      ".env-media video, .env-media .film-fallback",
      { yPercent: -8, scale: 1.08 },
      {
        yPercent: 8,
        scale: 1.14,
        ease: "none",
        scrollTrigger: {
          trigger: ".environment",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    const bar = document.querySelector(".scroll-progress span");
    if (bar) {
      gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
      gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
      });
    }

    const nav = document.querySelector(".nav");
    if (nav) {
      ScrollTrigger.create({
        start: 80,
        end: "max",
        onUpdate: (self) => {
          const hide = self.direction === 1 && self.scroll() > 520;
          nav.classList.toggle("is-hidden", hide);
        },
      });
    }

    const glow = document.querySelector(".pointer-glow");
    if (glow && window.matchMedia("(pointer: fine)").matches) {
      const xTo = gsap.quickTo(glow, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(glow, "y", { duration: 0.7, ease: "power3.out" });
      onMove = (event) => {
        glow.classList.add("is-on");
        xTo(event.clientX);
        yTo(event.clientY);
      };
      onLeave = () => glow.classList.remove("is-on");
      window.addEventListener("pointermove", onMove);
      document.addEventListener("pointerleave", onLeave);
    }
  });

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  requestAnimationFrame(refresh);

  return () => {
    window.removeEventListener("load", refresh);
    if (onMove) window.removeEventListener("pointermove", onMove);
    if (onLeave) document.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("click", onAnchor);
    lockObserver.disconnect();
    ctx.revert();
    gsap.ticker.remove(onTick);
    lenis.destroy();
  };
}
