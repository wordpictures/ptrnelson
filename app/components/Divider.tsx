import styles from "./Divider.module.css";

/** The site's 4px rounded hairline between sections, with section spacing on both sides. */
export function Divider({ flush = false, className }: { flush?: boolean; className?: string }) {
  const classes = [styles.divider, flush && styles.flush, className].filter(Boolean).join(" ");
  return <hr className={classes} />;
}
