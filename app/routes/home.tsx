import { Container } from "~/components/Container";
import { Divider } from "~/components/Divider";
import { Nav } from "~/components/Nav";
import { site } from "~/content/site";
import { Clients } from "~/features/home/Clients";
import { Experience } from "~/features/home/Experience";
import { Explorations } from "~/features/home/Explorations";
import { Hero } from "~/features/home/Hero";
import { Kindness } from "~/features/home/Kindness";
import { pageMeta } from "~/lib/meta";
import styles from "./page.module.css";

export const meta = () =>
  pageMeta({
    title: "Peter Nelson | Senior Design Leader",
    description: site.description,
    path: "/",
    image: "og/home",
  });

export default function HomeRoute() {
  return (
    <Container className={styles.page}>
      <Nav />
      <main>
        <Hero />
        <Clients />
        <Divider />
        <Kindness />
        <Divider />
        <Experience />
        <Divider />
        <Explorations />
      </main>
    </Container>
  );
}
