import { useEffect, useRef, useState } from "react";

export function Film({ src, label, className }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;

    const tryPlay = () => {
      const play = video.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => {});
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, []);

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
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label={label}
      onError={() => setFailed(true)}
    />
  );
}
