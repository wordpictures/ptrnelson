import type { MediaKey, RichText } from "./types";

export const about = {
  title: "About",
  portrait: "about/portrait" as MediaKey,
  /** Still frame of the wave gradient: shown until WebGL starts, and if it can't (hidden on mobile). */
  art: "about/shader-still" as MediaKey,
  intro: [
    "I am currently a Senior UX Designer at Amazon Web Services, where I help define emerging design patterns for complex cloud products.",
    "From AI-assisted workflows to hybrid cloud infrastructure, my work centers on reducing friction and bringing clarity to some of AWS’s most business-critical services like EC2, VPC, and EBS.",
    "Before Amazon, I founded Threshold, a three-sided marketplace that helped performers host live events in their fans’ homes and businesses. I led the company from concept to launch, shaping product vision, brand, customer research, go-to-market strategy, and the end-to-end experience.",
    "Earlier in my career, I spent over a decade at agencies in Seattle and Spokane, leading teams and delivering work for companies like Netflix, Disney, HBO, Microsoft, Intel, Deloitte, and Booking.com.",
    "Highlights include collaborating with Wieden+Kennedy on Booking.com's [\"Booking Yeah\"](https://www.youtube.com/watch?v=25p9OgnxLo4) campaign, contributing to Microsoft's [\"Cloud Power\"](https://www.youtube.com/watch?v=MTsnYyUyAVA) launch alongside Deutsch NY, and developing the visual language for Pat Gelsinger's [VMworld](https://web.archive.org/web/20250722141724/https://fortune.com/2015/09/01/vmworld-vmware-five-things/) keynote speech.",
  ] satisfies RichText[],
  work: {
    heading: "Work",
    items: [
      { years: "2022-Present", role: "Sr UX Designer, Amazon" },
      { years: "2018-2022", role: "Founder/CEO, Threshold" },
      { years: "2017-2018", role: "Creative Director, Seven2" },
      { years: "2015-2017", role: "Art Director, Electric Pen" },
      { years: "2007-2015", role: "Graphic Designer, Buzzbee" },
    ],
  },
  skills: {
    heading: "Skills",
    items: [
      { label: "Design", value: "Figma, FigJam, Framer. Webflow, Storybook, Zeroheight, Tailwind, GitHub, Adobe Creative Cloud (Photoshop, Illustrator, InDesign), Affinity Suite" },
      { label: "Research", value: "UserTesting, Maze, Hotjar, Dovetail, Qualtrics, Mixpanel" },
      { label: "AI", value: "ChatGPT, Claude, Gemini, Perplexity, Cursor" },
      { label: "Project", value: "Jira, Notion, Asana, Slack, Miro, Loom, Github, Gitlab" },
    ],
  },
  education: {
    heading: "Education",
    items: [
      { label: "BA English Literature", value: "ASU, Summa Cum Laude" },
      { label: "BA Philosophy", value: "NWU, Summa Cum Laude" },
    ],
  },
  craft: {
    heading: "Craft",
    items: [
      { label: "UI/UX Design for AI Products", href: "https://online.stanford.edu/courses/xgal0001-uiux-design-ai-products", value: "Stanford, Aug 2026" },
      { label: "Agentic AI Intensive", href: "https://live.hdsrcourses.org/agentic-ai-intensive", value: "Harvard, June 2026" },
    ],
  },
};
