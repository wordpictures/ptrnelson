import { ResponsiveImage } from "~/components/ResponsiveImage";
import { RichText, SmartLink } from "~/components/RichText";
import { Divider } from "~/components/Divider";
import { about } from "~/content/about";
import styles from "./About.module.css";

export function AboutContent() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="about-title">
        <h1 id="about-title" className={styles.title}>
          {about.title}
        </h1>
        <div className={styles.imageRow}>
          <ResponsiveImage media={about.portrait} sizes="200px" priority className={styles.portrait} />
          <ResponsiveImage
            media={about.art}
            sizes="(max-width: 1199px) 70vw, 912px"
            alt=""
            priority
            className={styles.art}
          />
        </div>
        <div className={styles.intro}>
          {about.intro.map((p) => (
            <p key={p.slice(0, 24)}>
              <RichText text={p} linkClassName={styles.inlineLink} />
            </p>
          ))}
        </div>
      </section>

      {/* Order matches Framer: the tablet variant lists Education before Skills. */}
      <div className={styles.sections}>
        <section className={styles.work} aria-labelledby="work-title" data-reveal="">
          <Divider />
          <h2 id="work-title" className={styles.heading}>
            {about.work.heading}
          </h2>
          <dl className={styles.timeline}>
            {about.work.items.map((w) => (
              <div key={w.years} className={styles.timelineRow}>
                <dt className={styles.years}>{w.years}</dt>
                <dd className={styles.roleText}>{w.role}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.skills} aria-labelledby="skills-title" data-reveal="">
          <Divider />
          <h2 id="skills-title" className={styles.heading}>
            {about.skills.heading}
          </h2>
          <dl className={styles.list}>
            {about.skills.items.map((s) => (
              <div key={s.label}>
                <dt className={styles.label}>{s.label}</dt>
                <dd className={styles.value}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.education} aria-labelledby="education-title" data-reveal="">
          <Divider />
          <h2 id="education-title" className={styles.heading}>
            {about.education.heading}
          </h2>
          <dl className={styles.list} data-layout="rows">
            {about.education.items.map((e) => (
              <div key={e.label} className={styles.row}>
                <dt className={styles.label}>{e.label}</dt>
                <dd className={styles.value}>{e.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.craft} aria-labelledby="craft-title" data-reveal="">
          <Divider />
          <h2 id="craft-title" className={styles.heading}>
            {about.craft.heading}
          </h2>
          <dl className={`${styles.list} ${styles.craftList}`} data-layout="rows">
            {about.craft.items.map((c) => (
              <div key={c.label} className={styles.row}>
                <dt className={styles.label}>
                  <SmartLink href={c.href} className={styles.courseLink}>
                    {c.label}
                  </SmartLink>
                </dt>
                <dd className={styles.value}>{c.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
