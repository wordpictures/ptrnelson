import type { Config } from "@react-router/dev/config";
import { caseStudyPaths } from "./app/content/case-studies/paths";

export default {
  appDirectory: "app",
  buildDirectory: "dist",
  // Static site: no server runtime. Every route below is prerendered to its
  // own index.html; anything else falls back to __spa-fallback.html.
  ssr: false,
  prerender: ["/", "/about", ...caseStudyPaths],
} satisfies Config;
