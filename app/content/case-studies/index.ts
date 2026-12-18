import type { CaseStudy } from "../types";
import { endOfTerm } from "./end-of-term";
import { homeIsWhereTheArtLives } from "./home-is-where-the-art-lives";
import { rightTimeRightPlace } from "./right-time-right-place";
import { seeingTheWholePicture } from "./seeing-the-whole-picture";

export const caseStudies: CaseStudy[] = [
  seeingTheWholePicture,
  endOfTerm,
  rightTimeRightPlace,
  homeIsWhereTheArtLives,
];

export function findCaseStudy(company: string | undefined, slug: string | undefined) {
  return caseStudies.find((c) => c.company === company && c.slug === slug);
}

export function caseStudyPath(c: Pick<CaseStudy, "company" | "slug">) {
  return `/case-studies/${c.company}/${c.slug}`;
}
