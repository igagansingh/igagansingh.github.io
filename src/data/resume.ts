export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  badges?: string[];
}

export interface Education {
  degree: string;
  field: string;
  school: string;
  start: string;
  end: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const experience: Experience[] = [
  {
    role: 'Senior Software Engineer',
    company: 'ServiceNow',
    companyUrl: 'https://www.servicenow.com/',
    location: 'CA, USA',
    start: 'Mar 2025',
    end: 'Present',
    current: true,
    summary:
      'Engineer on the API authentication team, leading auth work for AI-era use cases.',
    bullets: [
      'Led the architecture and delivery of a third-party IdP trust feature enabling AI clients (through MCP servers) to sign in with enterprise IdPs like Okta and Azure — architected and shipped in two weeks for a high-value customer, defining cross-team contracts with the MCP server team before IdP trust landed in MCP Auth.',
      'Drive ServiceNow’s MCP story — operating as an MCP client and hardening the MCP server’s authentication layer.',
      'Lead cross-team initiatives, review designs, and mentor engineers on the auth team.',
    ],
    badges: ['OAuth 2.0 / 2.1', 'OIDC', 'MCP', 'Java', 'Policies'],
  },
  {
    role: 'Software Engineer',
    company: 'ServiceNow',
    companyUrl: 'https://www.servicenow.com/',
    location: 'CA, USA',
    start: 'Jan 2022',
    end: 'Feb 2025',
    summary:
      'Engineer on the API authentication team — responsible for the OAuth 2.0 / OAuth 2.1 protocol surface, the token & credential service, and the policies that govern them.',
    bullets: [
      'Owned the token & credential service end to end — issuing, validating, and rotating OAuth 2.0 / OAuth 2.1 tokens across grants, PKCE, client credentials, and refresh-token lifecycle.',
      'Built and maintained client-management and access/token policies: client registration, secrets, allowed grants, scopes, consent, and token lifetimes.',
      'Implemented OAuth 2.0 / OAuth 2.1 protocol behavior in an in-house Java web framework, supporting enterprise and on-prem deployments.',
    ],
  },
  {
    role: 'Systems Engineer',
    company: 'Infosys',
    companyUrl: 'https://www.infosys.com/',
    location: 'India',
    start: 'Sep 2018',
    end: 'Dec 2019',
    summary:
      'Backend developer on enterprise product teams, building and shipping REST APIs in Java / Spring Boot.',
    bullets: [
      'Developed backend APIs in Java with Spring Boot, tested with TestNG and Mockito, and validated via Postman.',
      'Deployed and ran services on virtual machines and cloud infrastructure, working with search, messaging, and NoSQL databases.',
      'Earlier trained on the iOS ecosystem (Swift, Cocoa) and shipped an iOS app backed by a Java + SQL backend.',
    ],
  },
];

export const earlierRoles: { role: string; company: string; start: string; end: string }[] = [
  { role: 'Graduate Assistant', company: 'California State University, Long Beach', start: '2020', end: '2021' },
  { role: 'Software Engineer Intern', company: 'VersionAbsolute Design Studio', start: '2017', end: '2017' },
];

export const education: Education[] = [
  {
    degree: 'Master of Science',
    field: 'Computer Science',
    school: 'California State University, Long Beach',
    start: '2020',
    end: '2021',
  },
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science',
    school: 'Guru Gobind Singh Indraprastha University',
    start: '2014',
    end: '2018',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Protocols & Standards',
    skills: ['OAuth 2.0', 'OAuth 2.1', 'OIDC', 'JWT', 'PKCE', 'mTLS', 'MCP (Model Context Protocol)'],
  },
  {
    title: 'Languages & Platforms',
    skills: ['Java', 'Spring Boot', 'Python', 'JavaScript / TypeScript', 'SQL', 'Android (Java)'],
  },
  {
    title: 'Auth Domain',
    skills: ['Token lifecycle', 'Credential management', 'Client & access policies', 'Scopes & consent', 'JWK / key rotation', '3rd-party IdP integration'],
  },
  {
    title: 'Way of Working',
    skills: ['Agile / Scrum', 'Cross-functional teams', 'Design reviews', 'Mentorship', 'On-prem & cloud'],
  },
];

export const typingRoles = [
  'OAuth & API AuthN engineer',
  'token & policy wrangler',
  'MCP enthusiast',
  'DIY hobbyist',
  'binge-watcher',
];
