export const site = {
  title: 'Gagandeep Singh',
  shortTitle: 'igagansingh',
  description:
    'Senior Software Engineer working on API authentication at ServiceNow. OAuth, tokens, policies, MCP — and occasionally, a good trip.',
  url: 'https://igagansingh.com',
  analytics: {
    gtag: 'G-S8446W2KTH',
  },
  author: {
    name: 'Gagandeep Singh',
    email: 'igagandeep.s@gmail.com',
    location: 'San Jose, CA',
    resume: '/resume/GagandeepSingh.pdf',
  },
  socials: {
    github: { url: 'https://github.com/igagansingh', label: 'GitHub' },
    linkedin: { url: 'https://www.linkedin.com/in/igagansingh/', label: 'LinkedIn' },
    instagram: { url: 'https://www.instagram.com/igagansingh', label: 'Instagram' },
    email: { url: 'mailto:igagandeep.s@gmail.com', label: 'Email' },
    rss: { url: '/rss.xml', label: 'RSS' },
  },
} as const;

export type SocialKey = keyof typeof site.socials;
