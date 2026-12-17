import type { CaseStudySection as Section } from "~/content/types";
import { BlockRenderer } from "./BlockRenderer";
import styles from "./CaseStudy.module.css";

export function CaseStudySection({ section, index }: { section: Section; index: number }) {
  const id = `section-${index + 1}`;
  return (
    <section className={styles.section} aria-labelledby={id} data-reveal="">
      <div className={styles.sectionHead}>
        <p className={styles.eyebrow}>{section.eyebrow}</p>
        <h2 id={id} className={styles.sectionTitle}>
          {section.heading}
        </h2>
      </div>
      <BlockRenderer blocks={section.blocks} />
    </section>
  );
}
