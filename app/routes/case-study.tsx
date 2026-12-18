import { Navigate } from "react-router";
import type { Route } from "./+types/case-study";
import { Container } from "~/components/Container";
import { caseStudyPath, findCaseStudy } from "~/content/case-studies";
import type { MediaKey } from "~/content/types";
import { CaseStudyTemplate } from "~/features/case-study/CaseStudyTemplate";
import { pageMeta } from "~/lib/meta";
import styles from "./page.module.css";

export function meta({ params }: Route.MetaArgs) {
  const study = findCaseStudy(params.company, params.slug);
  if (!study) return [{ title: "Peter Nelson" }];
  return pageMeta({
    title: `${study.title} | Peter Nelson`,
    description: study.subtitle,
    path: caseStudyPath(study),
    image: `og/${study.slug}` as MediaKey,
  });
}

export default function CaseStudyRoute({ params }: Route.ComponentProps) {
  const study = findCaseStudy(params.company, params.slug);
  if (!study) return <Navigate to="/" replace />;
  return (
    <Container className={styles.caseStudyPage}>
      <CaseStudyTemplate study={study} />
    </Container>
  );
}
