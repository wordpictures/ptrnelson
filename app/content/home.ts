import type { ExperienceEntry, MediaKey, Testimonial } from "./types";

export const hero = {
  title: "Hello.",
  intro:
    "I'm Peter Nelson, a design leader with 20+ years experience across enterprise platforms, startup founding, & creative direction. I build elegant solutions to complex problems—shipped with empathy & care.",
};

export const clients: { heading: string; rows: MediaKey[][] } = {
  heading: "Clients",
  rows: [
    [
      "home/clients/google",
      "home/clients/hbo",
      "home/clients/meta",
      "home/clients/amazon",
      "home/clients/att",
      "home/clients/deloitte",
    ],
    [
      "home/clients/microsoft",
      "home/clients/netflix",
      "home/clients/nike",
      "home/clients/tiktok",
      "home/clients/disney",
      "home/clients/nintendo",
      "home/clients/paramount",
    ],
  ],
};

// Quote wording: Framer's mobile variant (the later edit) except Matthew
// Epler's, which keeps the desktop wording with only the ".." typo fixed.
// See docs/unused-copy.md for the alternate wording.
export const kindness: {
  heading: string;
  testimonials: Testimonial[];
  viewMore: { label: string; href: string };
} = {
  heading: "Kindness",
  testimonials: [
    {
      quote:
        "\"Peter is one of those rare designers whose talent is immediately obvious but whose impact goes far beyond what’s visible on the screen. His eye for design is impeccable. But what truly sets him apart is the way he works: with rigor, intention, and a genuine respect for the people around him.\"",
      name: "Akshata Ketkar",
      title: "Sr Technical Product Manager, AWS",
      avatar: "home/testimonials/akshata-ketkar",
    },
    {
      quote:
        "\"Peter is that rare combination of human-first instinct and systems-level practice. His impact is clear and quantifiable. His enthusiasm is infectious, making him a natural leader…he's the sort of designer that cares as much about the people around him as he does his craft.\"",
      name: "Matthew Epler",
      title: "Principal Product Designer, Onebrief",
      avatar: "home/testimonials/matthew-epler",
    },
    {
      quote:
        "\"Peter led across product design, UX/UI, product research, and informational studies with a strong focus on customer outcomes…his contributions materially improved both the speed and quality of our research outputs, helping the team move faster and with better-informed decisions.\"",
      name: "Tyler Fleckenstein",
      title: "Engineering Manager, AWS",
      avatar: "home/testimonials/tyler-fleckenstein",
    },
    {
      quote:
        "\"One of the most talented and intentional designers I've ever had the privilege of working alongside. What makes Peter rare is the depth of his design intelligence. His range is extraordinary…consistently demonstrating he can operate at any altitude.\"",
      name: "Jonathan Nelson",
      title: "Director of Marketing, Ministry Brands",
      avatar: "home/testimonials/jonathan-nelson",
    },
    {
      quote:
        "\"Peter has been a mentor and an inspiration to me since we met. He has always been eager to help and provide feedback…when he's assisted me on projects his work has always been stellar and on point. I would highly recommend him!\"",
      name: "Teysia Parks",
      title: "Art Director, Salesforce",
      avatar: "home/testimonials/teysia-parks",
    },
    {
      quote:
        "\"The stuff we work on is notoriously technical but Peter has this way of taking really messy, complex infrastructure problems and turning them into something that actually feels intuitive for the user…he's honestly one of the best designers I’ve partnered with.\"",
      name: "Parag Nandi",
      title: "UX Designer, AWS",
      avatar: "home/testimonials/parag-nandi",
    },
  ],
  viewMore: {
    label: "View more",
    href: "https://www.linkedin.com/in/ptrnelson/details/recommendations/",
  },
};

export const experience: { heading: string; caseStudyLabel: string; entries: ExperienceEntry[] } = {
  heading: "Experience",
  caseStudyLabel: "Case study",
  entries: [
    {
      id: "amazon",
      company: "Amazon",
      role: "Sr UX Designer (L6)",
      dates: "2022-Present",
      video: "home/experience/amazon",
      description:
        "Lead design for AWS edge products, helping customers manage complex on-prem and cloud systems through simpler workflows, AI-assisted tools, and a more connected customer experience.",
      caseStudies: [
        { project: "Outpost CX", title: "Seeing the whole picture", href: "/case-studies/amazon/seeing-the-whole-picture" },
        { project: "Outpost Renewals", title: "End of term", href: "/case-studies/amazon/end-of-term" },
        { project: "Feature Engine", title: "Right time, right place", href: "/case-studies/amazon/right-time-right-place" },
      ],
    },
    {
      id: "threshold",
      company: "Threshold",
      role: "Founder / CEO",
      dates: "2018-2022",
      video: "home/experience/threshold",
      description:
        "Founded and launched a three-sided marketplace enabling artists to host live events in fans’ homes and businesses; owned product vision, go-to-market strategy, brand, business model, research, and marketing.",
      caseStudies: [
        { project: "0 to 1", title: "Home is where the art lives", href: "/case-studies/threshold/home-is-where-the-art-lives" },
      ],
    },
  ],
};

export const explorations = {
  heading: "Explorations",
  image: "home/explorations/lore-sketchpad" as MediaKey,
  title: "Lore",
  description:
    "What could an entertainment platform look like if it were built around AI from the ground up? Lore is a speculative concept I developed across two capstones that explored just that. At Stanford, I designed the user experience. At Harvard, I designed the agents behind it.",
  capstones: [
    { name: "Stanford Capstone", title: "Designing the discovery experience", cta: "View deck", href: "https://shorturl.at/cTjbj" },
    { name: "Harvard Capstone", title: "Building an agentic strategy", cta: "View deck", href: "https://shorturl.at/ssxGd" },
  ],
};
