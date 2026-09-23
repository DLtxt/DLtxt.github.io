// Site-wide settings. Empty links are hidden.
export default {
  title: "Devin Li",
  handle: "dltxt",
  tagline: "AI, cybersecurity & geopolitics",
  description: "Devin Li writes about AI, cybersecurity and geopolitics: frontier and open-weight models, offensive cyber capability, and the policy that has to catch up.",
  lang: "en",
  // Scheme + host only. The deploy workflow sets this from the GitHub Pages
  // config; the sub-path (if any) comes from Eleventy's --pathprefix.
  origin: process.env.SITE_ORIGIN || "http://localhost:4800",
  author: {
    name: "Devin Li",
    roles: [
      { title: "AI Security Engineer", org: "Robinhood" },
      { title: "ML Security Researcher", org: "Tsinghua University" },
    ],
  },
  links: {
    substack: "https://dltxt.substack.com",
    github: "https://github.com/DLtxt",
    linkedin: "",
    email: "",
  },
};
