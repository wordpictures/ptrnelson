import { Fragment } from "react";
import { Link } from "react-router";
import { AutoplayVideo } from "~/components/AutoplayVideo";
import { Divider } from "~/components/Divider";
import { experience } from "~/content/home";
import type { ExperienceEntry as Entry } from "~/content/types";
import styles from "./Home.module.css";

function ExperienceEntry({ entry }: { entry: Entry }) {
  return (
    <article id={entry.id} className={styles.entry} aria-labelledby={`${entry.id}-title`} data-reveal="">
      <AutoplayVideo media={entry.video} className={styles.media} label={`${entry.company} showreel`} />
      <div className={styles.entryHeader}>
        <div>
          <h3 id={`${entry.id}-title`} className={styles.company}>
            {entry.company}
          </h3>
          <p className={styles.role}>{entry.role}</p>
        </div>
        <p className={styles.dates}>{entry.dates}</p>
      </div>
      <p className={styles.description}>{entry.description}</p>
      <h4 className={styles.caseStudyLabel}>{experience.caseStudyLabel}</h4>
      <ul role="list" className={styles.projects}>
        {entry.caseStudies.map((c) => (
          <li key={c.href} className={styles.project}>
            <span className={styles.projectName}>{c.project}</span>
            <Link to={c.href} className={styles.projectLink}>
              {c.title}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Experience() {
  return (
    <section aria-labelledby="experience-title">
      <h2 id="experience-title" className={`${styles.sectionHeading} ${styles.sectionHeadingTight}`} data-reveal="">
        {experience.heading}
      </h2>
      {experience.entries.map((entry, i) => (
        <Fragment key={entry.id}>
          {i > 0 && <Divider />}
          <ExperienceEntry entry={entry} />
        </Fragment>
      ))}
    </section>
  );
}
