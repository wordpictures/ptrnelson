import { Carousel } from "~/components/Carousel";
import { ExternalLinkIcon } from "~/components/icons";
import { ResponsiveImage } from "~/components/ResponsiveImage";
import { kindness } from "~/content/home";
import type { Testimonial } from "~/content/types";
import styles from "./Home.module.css";

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className={styles.card}>
      <blockquote className={styles.quote}>{t.quote}</blockquote>
      <figcaption className={styles.person}>
        <ResponsiveImage media={t.avatar} sizes="64px" alt="" className={styles.avatar} />
        <div>
          <p className={styles.name}>{t.name}</p>
          <p className={styles.personTitle}>{t.title}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Kindness() {
  return (
    <section aria-labelledby="kindness-title" data-reveal="">
      <h2 id="kindness-title" className={styles.sectionHeading}>
        {kindness.heading}
      </h2>
      <Carousel
        variant="cards"
        label="Recommendations"
        slides={kindness.testimonials.map((t) => ({
          key: t.name,
          label: `Recommendation from ${t.name}`,
          content: <TestimonialCard t={t} />,
        }))}
      />
      <a href={kindness.viewMore.href} target="_blank" rel="noopener noreferrer" className={styles.viewMore}>
        {kindness.viewMore.label}
        <ExternalLinkIcon />
        <span className="sr-only">(LinkedIn recommendations, opens in a new tab)</span>
      </a>
    </section>
  );
}
