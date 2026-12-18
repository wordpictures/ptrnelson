import { Container } from "~/components/Container";
import { Nav } from "~/components/Nav";
import { site } from "~/content/site";
import { AboutContent } from "~/features/about/AboutContent";
import { pageMeta } from "~/lib/meta";
import styles from "./page.module.css";

export const meta = () =>
  pageMeta({
    title: "About | Peter Nelson",
    description: site.description,
    path: "/about",
    image: "og/about",
  });

export default function AboutRoute() {
  return (
    <Container className={styles.page}>
      <Nav />
      <main>
        <AboutContent />
      </main>
    </Container>
  );
}
