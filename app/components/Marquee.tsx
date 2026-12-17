import { useEffect, useRef, type CSSProperties } from "react";
import type { MediaKey } from "~/content/types";
import { getImage } from "~/lib/media";
import styles from "./Marquee.module.css";

/** Logo scroll speed in CSS px per second, constant at every viewport width. */
const SPEED = 40;

type Props = {
  logos: MediaKey[];
  direction: "left" | "right";
  label: string;
};

/**
 * Infinite logo ticker. The list is rendered twice and the track slides by
 * exactly one copy, so the loop is seamless. The duration is derived from
 * the measured copy width so speed stays constant across breakpoints.
 */
export function Marquee({ logos, direction, label }: Props) {
  const copyRef = useRef<HTMLUListElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const copy = copyRef.current;
    const root = rootRef.current;
    if (!copy || !root) return;
    const update = () => root.style.setProperty("--marquee-duration", `${copy.scrollWidth / SPEED}s`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(copy);
    return () => ro.disconnect();
  }, []);

  const renderList = (hidden: boolean) =>
    logos.map((key) => {
      const asset = getImage(key);
      if (!asset) return null;
      return (
        <li key={key} className={styles.item}>
          <img
            src={`${asset.src}-${asset.widths[0]}.webp`}
            width={asset.width}
            height={asset.height}
            alt={hidden ? "" : asset.alt}
            loading="lazy"
            decoding="async"
            className={styles.logo}
          />
        </li>
      );
    });

  return (
    <div
      ref={rootRef}
      className={styles.marquee}
      data-direction={direction}
      style={{ "--marquee-duration": "40s" } as CSSProperties}
    >
      <div className={styles.track}>
        <ul ref={copyRef} role="list" aria-label={label} className={styles.copy}>
          {renderList(false)}
        </ul>
        <ul role="list" aria-hidden="true" className={`${styles.copy} ${styles.clone}`}>
          {renderList(true)}
        </ul>
      </div>
    </div>
  );
}
