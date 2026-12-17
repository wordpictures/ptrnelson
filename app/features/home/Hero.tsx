import { hero } from "~/content/home";
import styles from "./Home.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <h1 id="hero-title" className={styles.title}>
        {hero.title}
      </h1>
      <p className={styles.intro}>{hero.intro}</p>
    </section>
  );
}
