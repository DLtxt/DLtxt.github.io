// Site-wide settings. Empty links are hidden.
export default {
  title: "Devin Li",
  handle: "dltxt",
  tagline: "AI, geopolitics & security",
  description: "Devin Li writes about AI, geopolitics and security.",
  lang: "en",
  // Scheme + host only. The deploy workflow sets this from the GitHub Pages
  // config; the sub-path (if any) comes from Eleventy's --pathprefix.
  origin: process.env.SITE_ORIGIN || "http://localhost:4800",
  author: {
    name: "Devin Li",
  },
  links: {
    github: "https://github.com/DLtxt",
    linkedin: "https://www.linkedin.com/in/devin-li-aa60ab1b9/",
    email: "",
  },
};
