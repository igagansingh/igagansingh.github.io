export interface Project {
  name: string;
  tagline: string;
  description: string;
  image?: string;
  links: { label: string; url: string }[];
  tags: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: 'Sikh-O Punjabi',
    tagline: 'Learn Punjabi the fun way',
    description:
      'An interactive Android app that makes learning Punjabi easy, simple and fun. Built during my early engineering days — my first taste of shipping something people actually use.',
    image: '/projects/sikho.png',
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.gagandeep.developer.sikh_o&hl=en&gl=US' },
      { label: 'GitHub', url: 'https://github.com/igagansingh/Sikh-o-Punjabi' },
    ],
    tags: ['Android', 'Java', 'Gradle'],
    featured: true,
  },
  {
    name: 'understanding-mcp',
    tagline: 'Notes on MCP internals',
    description:
      'A growing set of notes and experiments on the Model Context Protocol — how clients connect to servers, how auth works, and how to wire MCP into real products.',
    links: [{ label: 'GitHub', url: 'https://github.com/igagansingh/understanding-mcp' }],
    tags: ['MCP', 'Auth', 'Writing'],
    featured: true,
  },
];
