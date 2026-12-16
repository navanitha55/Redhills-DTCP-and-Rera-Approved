import { useEffect, useRef, useState } from "react";
import { HERO_VIDEOS, HERO_VIDEO_FALLBACK } from "@/config/siteConfig";

/**
 * Autoplay drone background video carousel.
 * - Muted + playsInline for mobile autoplay support
 * - Cycles through HERO_VIDEOS array
 * - Falls back gracefully if a video can't be loaded
 */
const HeroVideoBackground = ({ poster }: { poster?: string }) => {
  const videos = HERO_VIDEOS.length > 0 ? HERO_VIDEOS : [HERO_VIDEO_FALLBACK];
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onEnd = () => setIndex((i) => (i + 1) % videos.length);
    const onError = () => setIndex((i) => (i + 1) % videos.length);
    v.addEventListener("ended", onEnd);
    v.addEventListener("error", onError);
    v.play().catch(() => {});
    return () => {
      v.removeEventListener("ended", onEnd);
      v.removeEventListener("error", onError);
    };
  }, [index, videos.length]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        key={videos[index]}
        ref={ref}
        className="w-full h-full object-cover"
        autoPlay
        muted
        playsInline
        loop={videos.length === 1}
        poster={poster}
      >
        <source src={videos[index]} type="video/mp4" />
      </video>
      {/* Cinematic overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-secondary/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-secondary/30" />
    </div>
  );
};

export default HeroVideoBackground;
