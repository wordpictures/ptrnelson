import { ResponsiveImage } from "~/components/ResponsiveImage";
import { MediaPlaceholder } from "~/components/MediaPlaceholder";
import { VimeoEmbed } from "~/components/VimeoEmbed";
import type { CaseStudy } from "~/content/types";
import styles from "./CaseStudy.module.css";

export function CaseStudyHero({ study }: { study: CaseStudy }) {
  const { hero } = study;
  return (
    <div className={styles.hero}>
      <div className={styles.headline}>
        <h1 id="case-study-title" className={styles.title}>
          {study.title}
        </h1>
        <p className={styles.subtitle}>{study.subtitle}</p>
      </div>
      <p className={styles.tag}>
        <span>{study.companyName}</span>
        <span>{study.years}</span>
      </p>
      {hero?.type === "image" && (
        <ResponsiveImage
          media={hero.media}
          sizes="(max-width: 1400px) 80vw, 1120px"
          priority
          className={styles.heroImage}
        />
      )}
      {hero?.type === "vimeo" && <VimeoEmbed id={hero.id} title={hero.title} />}
      {hero?.type === "placeholder" && <MediaPlaceholder label={hero.label} className={styles.heroPlaceholder} />}
    </div>
  );
}
