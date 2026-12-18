import { PillButton } from "~/components/PillButton";
import { ResponsiveImage } from "~/components/ResponsiveImage";
import { explorations } from "~/content/home";
import styles from "./Home.module.css";

export function Explorations() {
  return (
    <section aria-labelledby="explorations-title" data-reveal="">
      <h2
        id="explorations-title"
        className={`${styles.sectionHeading} ${styles.sectionHeadingTight} ${styles.explorationsHeading}`}
      >
        {explorations.heading}
      </h2>
      <ResponsiveImage
        media={explorations.image}
        sizes="(max-width: 1400px) 80vw, 1120px"
        className={`${styles.media} ${styles.explorationsImage}`}
      />
      <h3 className={styles.loreTitle}>{explorations.title}</h3>
      <p className={styles.description}>{explorations.description}</p>
      <ul role="list" className={styles.capstones}>
        {explorations.capstones.map((c) => (
          <li key={c.href} className={styles.capstone}>
            <p className={styles.project}>
              <span className={styles.projectName}>{c.name}</span>
              <span>{c.title}</span>
            </p>
            <PillButton href={c.href}>
              {c.cta}
              <span className="sr-only"> for the {c.name} (opens in a new tab)</span>
            </PillButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
