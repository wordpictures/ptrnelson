// Kept dependency-free so react-router.config.ts can import it at build time.
export const caseStudyRoutes = [
  { company: "amazon", slug: "seeing-the-whole-picture" },
  { company: "amazon", slug: "end-of-term" },
  { company: "amazon", slug: "right-time-right-place" },
  { company: "threshold", slug: "home-is-where-the-art-lives" },
] as const;

export type CaseStudySlug = (typeof caseStudyRoutes)[number]["slug"];

export const caseStudyPaths = caseStudyRoutes.map(
  (r) => `/case-studies/${r.company}/${r.slug}`,
);
