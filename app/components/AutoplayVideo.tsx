import { useEffect, useRef, useState } from "react";
import type { MediaKey } from "~/content/types";
import { getFile } from "~/lib/media";
import { MediaPlaceholder } from "./MediaPlaceholder";

/**
 * Muted, looping background video. Playback starts from JS after hydration
 * (React does not serialize `muted`, so the autoplay attribute alone is
 * unreliable). With reduced motion it stays paused and shows controls.
 */
export function AutoplayVideo({ media, className, label }: { media: MediaKey; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const src = getFile(media);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(isReduced);
    video.muted = true;
    if (!isReduced) void video.play().catch(() => {});
  }, []);

  if (!src) return <MediaPlaceholder label={`Missing video: ${media}`} className={className} />;
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduced}
      aria-label={label}
    />
  );
}
