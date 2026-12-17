import { Fragment } from "react";
import { BackLink } from "~/components/BackLink";
import { Divider } from "~/components/Divider";
import type { CaseStudy } from "~/content/types";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudySection } from "./CaseStudySection";
import { Tldr } from "./Tldr";
import styles from "./CaseStudy.module.css";

/** One template for every case study: back link, hero, tldr, sections, back link. */
export function CaseStudyTemplate({ study }: { study: CaseStudy }) {
  const back = `/#${study.company}`;
  return (
    <>
      <header className={styles.backRow}>
        <BackLink to={back} />
      </header>
      <main>
        <article aria-labelledby="case-study-title">
          <CaseStudyHero study={study} />
          <Tldr tldr={study.tldr} />
          {study.sections.map((section, i) => (
            <Fragment key={section.heading}>
              <Divider />
              <CaseStudySection section={section} index={i} />
            </Fragment>
          ))}
        </article>
        <div className={styles.bottomBack}>
          <BackLink to={back} />
        </div>
      </main>
    </>
  );
}
