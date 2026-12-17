import type { CaseStudy } from "../types";

// Copy transcribed verbatim from the desktop variant of
// ptrnelson.com/case-studies/amazon/seeing-the-whole-picture.
export const seeingTheWholePicture: CaseStudy = {
  slug: "seeing-the-whole-picture",
  company: "amazon",
  title: "Seeing the whole picture",
  subtitle: "Mapping the first end-to-end AWS Outposts user journey",
  companyName: "Amazon",
  years: "2024",
  hero: {
    type: "vimeo",
    id: "1180590556",
    title: "AWS Outposts Racks",
  },
  tldr: {
    product: "AWS Outposts: 1U/2U servers and 42U racks that extend AWS infrastructure and APIs to organizations running low-latency, data-sensitive workloads on premises.",
    role: "Customer Experience Lead",
    problem: "After a major re-org, there was no shared understanding of the full Outposts customer journey, where the biggest friction lived, or what should be improved first.",
    outcome: "I created the first holistic CX foundation for Outposts by mapping the full customer lifecycle, auditing key workflows and surfaces, and identifying the highest leverage usability and service gaps to inform future roadmap decisions.",
  },
  sections: [
    {
      eyebrow: "Overview",
      heading: "A new org and a new role",
      blocks: [
        {
          type: "image",
          media: "case-studies/seeing-the-whole-picture/overview",
        },
        {
          type: "p",
          text: "In the summer of 2024, I landed under new leadership with an exciting charter to own the entire customer experience for AWS Outposts.",
        },
        {
          type: "p",
          text: "It was a brand new org, a brand new product (to me at least), and a brand new team. So I had to get up to speed fast on a pretty messy ecosystem that consisted of multiple products, a web of internal teams, loads of backend dependencies, and a lot of technical knowledge (most of which lived inside people’s heads).",
        },
      ],
    },
    {
      eyebrow: "Problem",
      heading: "No one had the full picture",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/seeing-the-whole-picture/problem-illustration",
        },
        {
          type: "p",
          text: "Outposts are fully managed AWS servers and racks that bring cloud infrastructure and services on prem, deployed in customer data centers and managed through familiar AWS tools.",
        },
        {
          type: "p",
          text: "They’re not a simple software product. The product spans hardware, cloud infrastructure, logistics, installation, migration, operations, and shipping.",
        },
        {
          type: "p",
          text: "Customers experience one journey. But behind the scenes, the journey was fragmented across multiple teams, tools, and dozens of ownership boundaries. That made basic questions hard to answer.",
        },
        {
          type: "ul",
          items: [
            "Where are customers getting stuck?",
            "What parts of the experience are actually working well?",
            "What should we fix first?",
          ],
        },
        {
          type: "p",
          text: "Without a shared map, teams made siloed decisions without a complete view of the end-to-end experience.",
        },
      ],
    },
    {
      eyebrow: "Discovery",
      heading: "Looking beneath the surface",
      blocks: [
        {
          type: "gallery",
          items: [
            {
              media: "case-studies/seeing-the-whole-picture/journey-1",
            },
            {
              media: "case-studies/seeing-the-whole-picture/journey-2",
            },
            {
              media: "case-studies/seeing-the-whole-picture/journey-3",
            },
            {
              media: "case-studies/seeing-the-whole-picture/journey-4",
            },
          ],
          label: "Looking beneath the surface",
        },
        {
          type: "p",
          text: "I started by mapping the current Outposts journey across five stages: ordering, tracking, unboxing, installation, and returning.",
        },
        {
          type: "p",
          text: "For each stage, I captured key touchpoints, personas, the services involved, and the pain points along the way.",
        },
        {
          type: "divider",
        },
        {
          type: "gallery",
          items: [
            {
              media: "case-studies/seeing-the-whole-picture/console-brainstorm-1",
            },
            {
              media: "case-studies/seeing-the-whole-picture/console-brainstorm-2",
            },
            {
              media: "case-studies/seeing-the-whole-picture/console-brainstorm-3",
            },
            {
              media: "case-studies/seeing-the-whole-picture/console-brainstorm-4",
            },
            {
              media: "case-studies/seeing-the-whole-picture/console-brainstorm-5",
            },
          ],
          label: "Looking beneath the surface",
        },
        {
          type: "p",
          text: "I went a layer deeper with a heuristic analysis of the Outposts service page in the AWS console, evaluating user flows, interface patterns, and core jobs to be done.",
        },
        {
          type: "p",
          text: "Then I led cross-functional workshops to walk through the current experience, highlight key pain points, and generate ideas to improve them.",
        },
        {
          type: "divider",
        },
        {
          type: "gallery",
          items: [
            {
              media: "case-studies/seeing-the-whole-picture/home-install-1",
            },
            {
              media: "case-studies/seeing-the-whole-picture/home-install-2",
            },
            {
              media: "case-studies/seeing-the-whole-picture/home-install-3",
            },
            {
              media: "case-studies/seeing-the-whole-picture/home-install-4",
            },
            {
              media: "case-studies/seeing-the-whole-picture/console-brainstorm-5",
              only: "mobile",
            },
          ],
          label: "Looking beneath the surface",
        },
        {
          type: "p",
          text: "I also had an Outpost server delivered to my home so I could document the real-world experience from ordering and unboxing through launch and return.",
        },
        {
          type: "vimeo",
          id: "1180590511",
          title: "Outpost unboxing",
        },
      ],
    },
    {
      eyebrow: "Solution",
      heading: "Speaking with stakeholders",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/seeing-the-whole-picture/solution-illustration",
        },
        {
          type: "p",
          text: "Lastly, I interviewed key stakeholders across the org.",
        },
        {
          type: "p",
          text: "What emerged was an experience held together by manual processes and a whole lot of faith.",
        },
        {
          type: "ul",
          items: [
            "Customers lacked basic metrics like packet loss for troubleshooting",
            "Capacity increases and contract renewals were fully ticket driven",
            "One team described a 30 day connectivity outage at a major healthcare customer, made worse by missing diagnostic tooling",
            "Azure Local, Google Distributed Cloud, and Oracle Alloy were all moving toward simpler, self serve experiences while ours stayed operationally heavy",
          ],
        },
        {
          type: "p",
          text: "Together, these patterns gave us a shared view of what existed, what was broken, and where to drive the most value first.",
        },
      ],
    },
    {
      eyebrow: "Impact",
      heading: "A foundation, not a finish line",
      blocks: [
        {
          type: "image",
          media: "case-studies/seeing-the-whole-picture/impact",
        },
        {
          type: "p",
          text: "All of this research turned a vague charter into something actionable.",
        },
        {
          type: "p",
          text: "Instead of talking abstractly about \"improving Outposts CX,\" we had a concrete view of the customer lifecycle, the most painful touchpoints, and the highest leverage opportunities that fed directly into our Q4 2024 and 2025 roadmap.",
        },
        {
          type: "p",
          text: "Key outcomes:",
        },
        {
          type: "ul",
          items: [
            "20+ priority roadmap opportunities identified across the Outposts lifecycle including AI/ML workloads and online end-of-term experience improvements.",
            "80+ usability issues surfaced in the console audit including billing transparency gaps and single-order server provisioning constraints.",
            "30+ friction points identified from my home installation research including issues setting up VPN connections and reliance on 3P shipping partners.",
          ],
        },
      ],
    },
    {
      eyebrow: "Reflection",
      heading: "Knowing which direction to row",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/seeing-the-whole-picture/reflection-illustration",
        },
        {
          type: "p",
          text: "When I joined the Outposts team, there was no shared understanding of the end-to-end customer experience, so decisions were driven largely by hunches.",
        },
        {
          type: "p",
          text: "This was the first time anyone had mapped, audited, and made the full Outposts experience visible across teams. Product and engineering finally had a shared picture of the customer journey. Teams that had been solving problems in isolation could finally see how their piece connected to the whole.",
        },
        {
          type: "p",
          text: "That changed our roadmap conversations. Instead of debating priorities based on opinions, we could lean into evidence grounded in real customer friction.",
        },
        {
          type: "p",
          text: "This foundation directly informed roadmap planning and accelerated work on end-of-term experiences and installation improvements. The research framework kept producing insights well past Q4, 2024.",
        },
      ],
    },
  ],
};
