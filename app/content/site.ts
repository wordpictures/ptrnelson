export const site = {
  name: "Peter Nelson",
  origin: "https://www.ptrnelson.com",
  email: "hello@ptrnelson.com",
  year: "2026",
  // Description from the live site's <meta name="description">.
  description:
    "Senior product designer with 20+ years experience across enterprise platforms, startup founding, & creative direction. I build elegant solutions to complex problems, shipped with empathy & care.",
  nav: [
    { label: "HOME", to: "/" },
    { label: "ABOUT", to: "/about" },
  ],
} as const;
