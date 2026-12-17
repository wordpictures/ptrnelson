import { Marquee } from "~/components/Marquee";
import { clients } from "~/content/home";
import styles from "./Home.module.css";

export function Clients() {
  return (
    <section className={styles.clients} aria-labelledby="clients-title" data-reveal="">
      <h2 id="clients-title" className={styles.sectionHeading}>
        {clients.heading}
      </h2>
      <div className={styles.clientsCard}>
        {clients.rows.map((row, i) => (
          <Marquee
            key={i}
            logos={row}
            direction={i % 2 === 0 ? "left" : "right"}
            label={`Clients, row ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
