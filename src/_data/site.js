// Site-wide settings. Empty links are hidden.
export default {
  title: "Devin Li",
  handle: "dltxt",
  tagline: "AI, cybersecurity & geopolitics",
  description: "Devin Li writes about AI, cybersecurity and geopolitics.",
  lang: "en",
  // Scheme + host only. The deploy workflow sets this from the GitHub Pages
  // config; the sub-path (if any) comes from Eleventy's --pathprefix.
  origin: process.env.SITE_ORIGIN || "http://localhost:4800",
  author: {
    name: "Devin Li",
    roles: [
      { title: "AI Security Engineer", org: "Robinhood" },
      { title: "ML Researcher", org: "Tsinghua University" },
    ],
  },
  links: {
    substack: "https://dltxt.substack.com",
    github: "https://github.com/DLtxt",
    linkedin: "",
    email: "",
  },
};
