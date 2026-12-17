import type { CaseStudy } from "../types";

// Copy transcribed verbatim from the desktop variant of
// ptrnelson.com/case-studies/threshold/home-is-where-the-art-lives.
export const homeIsWhereTheArtLives: CaseStudy = {
  slug: "home-is-where-the-art-lives",
  company: "threshold",
  title: "Home is where the art lives.",
  subtitle: "Connecting artists, fans, and hosts through intimate live events.",
  companyName: "Threshold",
  years: "2018-2025",
  hero: {
    type: "vimeo",
    id: "300620064",
    title: "Threshold ~ Home is where the art lives.",
  },
  tldr: {
    product: "Threshold: a progressive web app connecting performing artists with fans through live, home-based events.",
    role: "Founder, CEO, brand, research and design lead",
    problem: "House shows were growing, but artists, fans, and hosts had no reliable way to find each other, coordinate events, or sell tickets.",
    outcome: "I launched a three-sided marketplace in less than 8 months, sold out 3 events, and validated demand before a global pandemic forced a pivot.",
  },
  sections: [
    {
      eyebrow: "Overview",
      heading: "Every home a venue.",
      blocks: [
        {
          type: "image",
          media: "case-studies/home-is-where-the-art-lives/overview",
        },
        {
          type: "p",
          text: "Threshold was a three-sided marketplace that helped performing artists find their fans globally and set up live events in their fans home or business.",
        },
        {
          type: "p",
          text: "As the solo founder, I handled everything from market research, business model development, brand identity, product design, and go-to-market strategy.",
        },
        {
          type: "p",
          text: "Our business model allowed artists to keep the majority of the revenue from event while giving their fans a unique way to connect with them perform in unique, intimate spaces.",
        },
      ],
    },
    {
      eyebrow: "Problem",
      heading: "Too few venues, too small a cut",
      blocks: [
        {
          type: "vimeo",
          id: "1180668727",
          title: "The venue gap",
        },
        {
          type: "p",
          text: "Threshold was built to solve three connected problems in the live performance market.",
        },
        {
          type: "p",
          text: "First, there simply aren't enough venues. Traditional spaces are limited, hard to book, and didn’t work well for many independent performers.",
        },
        {
          type: "p",
          text: "Second, when artists did land a venue, those venues often took a large cut of ticket and merch revenue, leaving performers with too little to justify the effort.",
        },
        {
          type: "p",
          text: "At the same time, house shows were growing as a grassroots alternative. They were intimate, affordable, and often better for both artists and fans. But they were also fragmented, hard to organize, and mostly spread by word of mouth. There was no easy way for performers to find hosts, for hosts to coordinate events, or for fans to discover and attend them.",
        },
        {
          type: "p",
          text: "Threshold was my attempt to make that hidden ecosystem visible, organized, and financially viable.",
        },
        {
          type: "p",
          text: "As both a musician and founder, this was a problem that was close to my heart and I believed I had the right mix of industry understanding and product thinking to try to solve it.",
        },
      ],
    },
    {
      eyebrow: "Discovery",
      heading: "Listening before building",
      blocks: [
        {
          type: "gallery",
          items: [
            {
              media: "case-studies/home-is-where-the-art-lives/research-map",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/research-social-posts",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/research-interviews",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/research-survey",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/research-survey-results-1",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/research-survey-results-2",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/research-survey-results-3",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/research-competitive-matrix",
            },
          ],
          label: "Listening before building",
        },
        {
          type: "p",
          text: "No one had a clear picture of the house show market, so I built one myself.",
        },
        {
          type: "p",
          text: "I mapped existing house show activity across the U.S., looked at pricing and demand patterns, and scraped social posts from fans and hosts to uncover recurring behaviors, workarounds, and friction points.",
        },
        {
          type: "p",
          text: "I also interviewed musicians, attendees, and hosts directly, surveyed more than 1,000 people to find where importance was high and satisfaction was low, and studied the existing competitive landscape.",
        },
        {
          type: "p",
          text: "A clear pattern emerged.",
        },
        {
          type: "p",
          text: "Artists didn't know where to play, how large their audience was, or what to charge. Fans didn't even know the shows existed.",
        },
      ],
    },
    {
      eyebrow: "Solution",
      heading: "Turning signal into product",
      blocks: [
        {
          type: "gallery",
          items: [
            {
              media: "case-studies/home-is-where-the-art-lives/sprint-1",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/sprint-2",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/sprint-3",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/sprint-4",
              only: "not-mobile",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-system",
              only: "mobile",
            },
          ],
          label: "Turning signal into product",
        },
        {
          type: "p",
          text: "Once I understood the core problems, I moved quickly into shaping a solution.",
        },
        {
          type: "p",
          text: "I kicked things off with a five-day design sprint at my house to better understand the space, explore divergent and convergent solutions, build a lo-fi prototype, and test it with real users. From there, I sketched core user flows and interface ideas, then worked closely with engineers to define the app’s architecture and ensure the product could scale beyond a promising concept.",
        },
        {
          type: "divider",
        },
        {
          type: "gallery",
          items: [
            {
              media: "case-studies/home-is-where-the-art-lives/design-lofi-mocks",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-app-architecture",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-system",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-logo",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-grouping-logic",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-step-sequence",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-illustrations",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-user-tests",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-heat-map-tests",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-optimization",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-app-features",
            },
            {
              media: "case-studies/home-is-where-the-art-lives/design-phone-and-laptop",
            },
          ],
          label: "Turning signal into product",
        },
        {
          type: "p",
          text: "With the foundation in place, I built a tokenized design system, developed a symbolically rich logo mark and visual language, and used behavioral design principles to shape the high-fidelity experience. I ran usability testing with tools like Hotjar, refined the product based on feedback, and iterated on details ranging from onboarding to map readability and heatmap color treatment.",
        },
        {
          type: "divider",
        },
        {
          type: "vimeo",
          id: "325078950",
          title: "Product video",
        },
        {
          type: "p",
          text: "The end result was a fully responsive progressive web app built with React, Redux, GraphQL, and Node.js. It was designed to feel simple, trustworthy, and fast, and engineering helped optimize performance to the point that we achieved near-perfect Google Lighthouse scores.",
        },
      ],
    },
    {
      eyebrow: "Impact",
      heading: "A good idea with unfortunate timing",
      blocks: [
        {
          type: "image",
          media: "case-studies/home-is-where-the-art-lives/impact-first-show",
        },
        {
          type: "p",
          text: "We set out to launch an MVP in nine months and sell 30 tickets at $30 within the first year.",
        },
        {
          type: "p",
          text: "We hit a stable beta in seven and a half months. A month after that, we sold over 50 tickets at $30 for a local musician's house show. We ran two more events with similar turnout, which gave us early proof that the model could work.",
        },
        {
          type: "p",
          text: "COVID hit Seattle soon after, putting an end to all in-person events. We quickly pivoted to virtual events to keep the platform running and continue testing the model.",
        },
        {
          type: "vimeo",
          id: "1145016648",
          title: "Threshold Mission & Vision",
        },
      ],
    },
    {
      eyebrow: "Reflection",
      heading: "The why",
      blocks: [
        {
          type: "p",
          text: "Threshold validated real demand for intimate experiences between artists and fans. Our early events sold out quickly. Fans loved it, and artists saw a new way to reach their audience while increasing their incomes.",
        },
        {
          type: "p",
          text: "I'm proud to have taken Threshold from an idea to reality. Building the brand, designing the product, launching the platform, and proving it worked in the real world.",
        },
        {
          type: "p",
          text: "But the thing I'm most proud of is taking a risk for a vision of the future where art is at the center of everyday life. A vision echoed by JFK over 60 years ago.",
        },
        {
          type: "divider",
        },
        {
          type: "quote",
          lines: [
            "“We look forward to an America which will reward achievement in the arts as we reward achievement in business or statecraft.",
            "We look forward to an America which will steadily raise the standards of artistic accomplishment and which will steadily enlarge cultural opportunities for all of our citizens.",
            "And we look forward to an America which commands respect around the world, not only for its strength, but for its civilization as well.",
            "If art is to nourish the roots of our culture, society must set the Artist free to follow her vision wherever it takes her.”",
          ],
          cite: "-John F. Kennedy, Oct 26th 1963, Amherst College",
        },
      ],
    },
  ],
};
