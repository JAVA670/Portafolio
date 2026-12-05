"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { AutoVideo } from "@/components/ui/AutoVideo";
import type { Video } from "@/lib/videos";

/** Thumbnail with a fallback chain (YouTube doesn't make every size). */
function Thumb({ video, className }: { video: Video; className: string }) {
  const [i, setI] = useState(0);
  const src = video.thumbs?.[i];
  if (!src) {
    return (
      <span className={`absolute inset-0 flex items-center justify-center bg-ink ${className}`}>
        <span className="meta px-4 text-center text-strobe/60">{video.title}</span>
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt=""
      fill
      unoptimized
      sizes="(min-width: 768px) 40vw, 100vw"
      className={`object-cover ${className}`}
      onError={() => setI((n) => n + 1)}
    />
  );
}

/**
 * Silent live preview for a YouTube film: the thumbnail first, then — once
 * the tile is on screen — a muted, looping, control-less player fades in
 * over it (scaled slightly to crop YouTube's chrome). It unmounts again off
 * screen. Reduced motion: thumbnail only.
 */
function YouTubePreview({ video, className }: { video: Video; className: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "120px 0px",
      threshold: 0.2,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion]);

  // Reveal a beat after the player loads so its start-up overlay is hidden.
  useEffect(() => {
    if (!inView) {
      const id = window.setTimeout(() => setShown(false), 0);
      return () => window.clearTimeout(id);
    }
  }, [inView]);

  const id = video.youtubeId!;
  const src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&iv_load_policy=3&disablekb=1&fs=0&modestbranding=1`;

  return (
    <span ref={ref} className="absolute inset-0 block overflow-hidden">
      <Thumb video={video} className={className} />
      {inView && (
        <span
          className={`pointer-events-none absolute inset-0 block transition-opacity duration-700 ${shown ? "opacity-100" : "opacity-0"}`}
          aria-hidden
        >
          <iframe
            src={src}
            title=""
            tabIndex={-1}
            allow="autoplay; encrypted-media; picture-in-picture"
            className="absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 border-0"
            onLoad={() => window.setTimeout(() => setShown(true), 1600)}
          />
        </span>
      )}
    </span>
  );
}

/** The silent preview for any film: local loop, YouTube player or Vimeo thumbnail. */
export function FilmPreview({ video, className = "" }: { video: Video; className?: string }) {
  if (video.kind === "file") {
    return <AutoVideo src={video.preview!} poster={video.still!} className={`h-full w-full object-cover ${className}`} />;
  }
  if (video.kind === "youtube") return <YouTubePreview video={video} className={className} />;
  return <Thumb video={video} className={className} />;
}
