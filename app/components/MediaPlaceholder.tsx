import styles from "./MediaPlaceholder.module.css";

/** Labeled stand-in for an asset that could not be fetched. */
export function MediaPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={[styles.placeholder, className].filter(Boolean).join(" ")} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}
