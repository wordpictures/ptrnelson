import { site } from "~/content/site";
import { Container } from "./Container";
import { Divider } from "./Divider";
import { EnvelopeIcon } from "./icons";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <Container as="footer" className={styles.footer}>
      <Divider flush />
      <div className={styles.row}>
        <a href={`mailto:${site.email}`} className={styles.email}>
          Let’s chat
          <EnvelopeIcon />
        </a>
        <p className={styles.copyright}>© {site.year}</p>
      </div>
    </Container>
  );
}
