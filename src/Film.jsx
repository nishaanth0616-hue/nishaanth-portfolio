import { useEffect, useRef, useState } from "react";

export function Film({ src, label, className }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    const syncPlayback = () => {
      if (!inView || preference.matches || document.hidden) {
        video.pause();
        return;
      }
      const play = video.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => {});
      }
    };

    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      },
      { rootMargin: "100px 0px" }
    ) : null;
    if (observer) observer.observe(video);
    else { inView = true; syncPlayback(); }
    preference.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [src]);

  if (failed) {
    return (
      <div className={`film-fallback ${className || ""}`} role="img" aria-label={label}>
        <span>Nishaanth</span>
      </div>
    );
  }

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      aria-label={label}
      onError={() => setFailed(true)}
    />
  );
}
