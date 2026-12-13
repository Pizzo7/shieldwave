"use client";

import { useEffect, useRef } from "react";

// Silent looping video. Plays only while on screen, and not at all for people who prefer reduced motion.
export default function LoopVideo({ name, className }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} className={className} src={`/videos/${name}.mp4`} poster={`/images/${name === "hero-loop" ? "hero-loop" : name}-poster.jpg`} muted loop playsInline preload="metadata" aria-hidden="true" />
  );
}
