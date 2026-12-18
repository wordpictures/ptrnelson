import type { CaseStudy } from "../types";

// Copy transcribed verbatim from the desktop variant of
// ptrnelson.com/case-studies/amazon/end-of-term.
export const endOfTerm: CaseStudy = {
  slug: "end-of-term",
  company: "amazon",
  title: "End of term",
  subtitle: "Redesigning the AWS Outposts end of term experience from a multi-week support process to a five minute self-service flow",
  companyName: "Amazon",
  years: "2025",
    hero: {
    type: "vimeo",
    id: "1180590486",
    title: "End of term",
  },// The source's hero is a Vimeo player with no video set; this uses the og:image photo instead.
  hero: { type: "image", media: "case-studies/end-of-term/outpost-presentation-1" },
  tldr: {
    product: "AWS Outposts: 1U/2U servers and 42U racks that extend AWS infrastructure and APIs to organizations running low-latency, data-sensitive workloads on premises.",
    role: "Customer Experience Lead",
    problem: "When an Outpost contract ended, customers had no self-service path to renew or return their hardware. Both options required support tickets, back and forth communication, and weeks of waiting.",
    outcome: "I designed a self service end-of-term experience that let customers renew for 1, 3, or 5 years or decommission their Outpost directly in the console, reducing a multi week operational process to less than five minutes.",
  },
  sections: [
    {
      eyebrow: "Overview",
      heading: "Managing the hardware horizon",
      blocks: [
        {
          type: "gallery",
          items: [
            {
              media: "case-studies/end-of-term/outpost-presentation-1",
            },
            {
              media: "case-studies/end-of-term/outpost-presentation-2",
            },
            {
              media: "case-studies/end-of-term/outpost-presentation-3",
            },
            {
              media: "case-studies/end-of-term/outpost-1u",
            },
            {
              media: "case-studies/end-of-term/outpost-racks",
            },
          ],
          label: "Managing the hardware horizon",
          size: "thumb",
        },
        {
          type: "p",
          text: "From 2024-2025, I owned the end-to-end customer experience for AWS Outposts, a service that extends AWS infrastructure into customer data centers.",
        },
        {
          type: "p",
          text: "When a 1, 3, or 5-year term ends, customers must decide whether to renew, move to month-to-month, or return the hardware.",
        },
        {
          type: "p",
          text: "I led design for that end-of-term experience, transforming a complex, support-driven workflow into a clear, self-service path.",
        },
      ],
    },
    {
      eyebrow: "Problem",
      heading: "Two options, zero self-service",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/end-of-term/problem-illustration",
        },
        {
          type: "p",
          text: "Prior to this launch, if a customer wanted to renew or return an Outpost, they had to contact support, open a support ticket, and coordinate the process through multiple stakeholders and a stream of emails. A process that should take minutes took weeks.",
        },
        {
          type: "p",
          text: "That created a bad experience at exactly the wrong moment. These are high consequence decisions involving infrastructure, contracts, billing, and live workloads.",
        },
        {
          type: "p",
          text: "What should have felt clear and procedural felt vague, slow, and risky.",
        },
      ],
    },
    {
      eyebrow: "Discovery",
      heading: "Visualizing the problem",
      blocks: [
        {
          type: "image",
          media: "case-studies/end-of-term/discovery-template",
        },
        {
          type: "p",
          text: "All of my projects live in a Figma template I built from the ground up. This template serves two primary purposes:",
        },
        {
          type: "ol",
          items: [
            "Provides everything we need to create great customer experiences inside a single source of truth.",
            "Acts as a guide through both design thinking and Amazon’s \"Working Backwards\" process with minimal handholding and maximal high-level output.",
          ],
        },
        {
          type: "p",
          text: "The template is organized into eight stages, from listening to release. Each stage has embedded activities, instructions, and ownership. The structure gives team members, particularly non-designers, just enough scaffolding to move fast while staying focused on the core problem.",
        },
        {
          type: "divider",
        },
        {
          type: "gallery",
          items: [
            {
              media: "case-studies/end-of-term/research-1",
            },
            {
              media: "case-studies/end-of-term/research-2",
            },
            {
              media: "case-studies/end-of-term/research-3",
            },
            {
              media: "case-studies/end-of-term/research-4",
            },
            {
              media: "case-studies/end-of-term/research-5",
            },
          ],
          label: "Visualizing the problem",
        },
        {
          type: "p",
          text: "I begin every project by listening to the customer.",
        },
        {
          type: "p",
          text: "Using customer interviews, support tickets, and service metrics, I mapped the targeted persona and created a journey map for the end-of-term experience. What I found confirmed the hunch. The primary barrier wasn't technical complexity. It was psychological. Users felt blind in the manual process, fearing a mistake would either delete mission-critical data or lock them into a contract they weren't ready for.",
        },
        {
          type: "p",
          text: "With the persona and journey map in hand, I wrote a problem statement and user story that gave the team a shared reference point for every decision that followed. The solution needed to provide functional automation and, equally as important, emotional reassurance.",
        },
        {
          type: "divider",
        },
        {
          type: "gallery",
          items: [
            {
              media: "case-studies/end-of-term/solutions-1",
            },
            {
              media: "case-studies/end-of-term/solutions-2",
            },
            {
              media: "case-studies/end-of-term/solutions-3",
            },
            {
              media: "case-studies/end-of-term/solutions-4",
            },
            {
              media: "case-studies/end-of-term/solutions-5",
            },
          ],
          label: "Visualizing the problem",
        },
        {
          type: "p",
          text: "With the problem defined, I worked with the team to explore solutions. We used the MoSCoW framework to prioritize what the product must, should, could, and would not include. I created storyboards to ground the team in the customer’s experience, then mapped end-to-end user flows to make every step explicit.",
        },
        {
          type: "p",
          text: "From there, I built a clickable prototype and tested it with real users. Before the study, I defined our hypothesis, method, and success criteria in a simple test plan so we knew exactly what we were validating and how to measure it.",
        },
      ],
    },
    {
      eyebrow: "Solution",
      heading: "One entry point, two guided paths",
      blocks: [
        {
          type: "vimeo",
          id: "1187533818",
          title: "AWS Outpost Renewal",
        },
        {
          type: "p",
          text: "With validated results, I worked with our PM and lead engineers to write a requirements doc, then built high fidelity mocks. The solution had two clear paths: renew or decommission.",
        },
        {
          type: "p",
          text: "Renewals let customers compare terms and move forward in-product.\nDecommissioning guided users through dependencies, resolving them step by step before safely shutting down.",
        },
        {
          type: "p",
          text: "The experience combined clear decision points, system feedback, and status visibility. Customers understood exactly what would happen before taking action.",
        },
        {
          type: "p",
          text: "To reduce anxiety, I introduced custom illustrations at key moments. They weren’t decorative. They were there to reduce cognitive load and make the process feel a bit more human.",
        },
        {
          type: "p",
          text: "Before release, I ran accessibility checks, developed error messaging and success metrics, and presented the work to our internal design committee for UX Sign Off.",
        },
      ],
    },
    {
      eyebrow: "Impact",
      heading: "From weeks to minutes",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/end-of-term/impact-illustration",
        },
        {
          type: "p",
          text: "This work moved a painful, support-heavy lifecycle event into the product itself.",
        },
        {
          type: "p",
          text: "The result was a self service flow that reduced a process that previously took multiple weeks to less than five minutes for the customer to complete. It also aimed to reduce support dependency and operational overhead at scale.",
        },
        {
          type: "p",
          text: "Key success metrics:",
        },
        {
          type: "p",
          text: "• 99%+ reduction in time-to-completion, from an average 2+ weeks to under 5 minutes",
        },
        {
          type: "p",
          text: "• 80% reduction in support tickets, reclaiming hundreds of hours for AWS account teams",
        },
        {
          type: "p",
          text: "• <5% total error rate",
        },
      ],
    },
    {
      eyebrow: "Reflection",
      heading: "Designing for the human, not just the admin",
      blocks: [
        {
          type: "illustration",
          media: "case-studies/end-of-term/reflection-illustration",
        },
        {
          type: "p",
          text: "Before this project, Outpost end-of-term decision were a black box. Customers had no visibility, no control, and no way to act without calling someone. Ugh.",
        },
        {
          type: "p",
          text: "This project wasn't just about creating a UI, it was about building trust. The illustrations, the dependency checklist, the step-by-step confirmation. None of it was technically complex. But it was the difference between a customer feeling confident enough to act on their own and a customer abandoning the flow to call support.",
        },
        {
          type: "p",
          text: "One account lead told me it was the first time a customer completed end-of-term without filing a ticket. That’s success.",
        },
      ],
    },
  ],
};
