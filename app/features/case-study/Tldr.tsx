import { LightbulbIcon } from "~/components/icons";
import type { CaseStudy } from "~/content/types";
import styles from "./CaseStudy.module.css";

const LABELS = [
  ["product", "Product"],
  ["role", "Role"],
  ["problem", "Problem"],
  ["outcome", "Outcome"],
] as const;

export function Tldr({ tldr }: { tldr: CaseStudy["tldr"] }) {
  return (
    <section className={styles.tldr} aria-labelledby="tldr-title">
      <div className={styles.tldrBar}>
        <LightbulbIcon />
        <h2 id="tldr-title" className={styles.tldrTitle}>
          tldr
        </h2>
      </div>
      <dl className={styles.tldrList}>
        {LABELS.map(([key, label]) => (
          <div key={key}>
            <dt className={styles.tldrLabel}>{label}</dt>
            <dd className={styles.tldrValue}>{tldr[key]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
