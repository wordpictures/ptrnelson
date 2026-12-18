import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronIcon } from "./icons";
import styles from "./Carousel.module.css";

export type Slide = { key: string; content: ReactNode; className?: string; label?: string };

type Props = {
  label: string;
  slides: Slide[];
  /** "cards" = testimonial cards, "gallery" = full-width image slides. */
  variant: "cards" | "gallery" | "thumbs";
};

/**
 * Horizontally scrolling, snap-aligned carousel with overlay prev/next
 * arrows (as on the source site). Touch, trackpad and keyboard scrolling
 * all work natively; the arrows step one slide at a time and hide at the
 * ends.
 */
export function Carousel({ label, slides, variant }: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const snapTimer = useRef<number | undefined>(undefined);

  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setAtStart(t.scrollLeft <= 2);
    setAtEnd(t.scrollLeft + t.clientWidth >= t.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    update();
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(t);
    return () => {
      t.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    const visible = Array.from(t.children).filter((c) => (c as HTMLElement).offsetParent !== null) as HTMLElement[];
    if (visible.length === 0) return;
    const origin = visible[0].offsetLeft;
    // Find the slide currently snapped to the start, then target its neighbour.
    let current = 0;
    visible.forEach((el, i) => {
      if (Math.abs(el.offsetLeft - origin - t.scrollLeft) < Math.abs(visible[current].offsetLeft - origin - t.scrollLeft)) current = i;
    });
    const target = visible[Math.max(0, Math.min(visible.length - 1, current + dir))];
    const left = Math.min(target.offsetLeft - origin, t.scrollWidth - t.clientWidth);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Safari can cancel a smooth programmatic scroll on a mandatory snap
    // container, so snapping is paused until the scroll settles.
    t.style.scrollSnapType = "none";
    t.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
    window.clearTimeout(snapTimer.current);
    const restore = () => {
      t.style.scrollSnapType = "";
      update();
    };
    if ("onscrollend" in t && !reduced) {
      t.addEventListener("scrollend", restore, { once: true });
      snapTimer.current = window.setTimeout(restore, 1000);
    } else {
      snapTimer.current = window.setTimeout(restore, reduced ? 0 : 600);
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <section className={styles.carousel} data-variant={variant} aria-roledescription="carousel" aria-label={label}>
      <ul ref={trackRef} role="list" className={styles.track} tabIndex={0} onKeyDown={onKeyDown}>
        {slides.map((s, i) => (
          <li
            key={s.key}
            className={[styles.slide, s.className].filter(Boolean).join(" ")}
            role="group"
            aria-roledescription="slide"
            aria-label={s.label ?? `${i + 1} of ${slides.length}`}
          >
            {s.content}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={`${styles.arrow} ${styles.prev}`}
        onClick={() => step(-1)}
        disabled={atStart}
        aria-label="Previous slide"
      >
        <ChevronIcon direction="left" />
      </button>
      <button
        type="button"
        className={`${styles.arrow} ${styles.next}`}
        onClick={() => step(1)}
        disabled={atEnd}
        aria-label="Next slide"
      >
        <ChevronIcon direction="right" />
      </button>
    </section>
  );
}
