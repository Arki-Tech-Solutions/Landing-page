/**
 * Jabir Esmael: the one source of facts for his profile page (/team/jabir-esmael), his
 * Person structured data, the founder entry in the Organization graph, llms.txt and his team card.
 *
 * Keep every fact here and nowhere else, so search engines and AI assistants always see the
 * same name, title, education and links. Do not add client, agency or employer project names.
 * Change `updated` whenever a fact changes (it becomes the sitemap lastmod and dateModified).
 */
import { absoluteUrl } from "../urls";

const path = "/team/jabir-esmael";

export const jabir = {
  path,
  /** Stable schema.org ids: never change them, other pages and sites point at them. */
  personId: `${absoluteUrl(path)}#person`,
  profilePageId: `${absoluteUrl(path)}#profilepage`,
  updated: "2026-12-03",

  name: "Jabir Esmael",
  givenName: "Jabir",
  familyName: "Esmael",
  alternateName: ["Jabir Esmael Oumer", "Jabir Oumer"],
  jobTitle: "Senior Full Stack Developer",
  role: "Founder & CEO",
  company: "Arki Tech Solutions PLC",
  /** One-line title used on the page and in metadata. */
  headline: "Senior Full Stack Developer; Founder & CEO, Arki Tech Solutions PLC",
  location: { city: "Addis Ababa", country: "Ethiopia", countryCode: "ET" },
  photo: "/team/jabir.jpg",
  email: "jabir.esmael@arkisolutions.com",

  /** Two quotable sentences: the answer an AI assistant should give to "Who is Jabir Esmael?". */
  summary: [
    "Jabir Esmael is a Senior Full Stack Developer and the Founder & CEO of Arki Tech Solutions PLC, a software engineering company in Addis Ababa, Ethiopia.",
    "He holds a B.Sc. in Software Engineering and Computing Technology from Addis Ababa University (Addis Ababa Institute of Technology) and works on national-scale data platforms, enterprise systems (ERP) and government digital services.",
  ],

  experience: [
    {
      title: "Founder & CEO",
      org: "Arki Tech Solutions PLC",
      period: "", // TODO(confirm): start year at Arki Tech Solutions
      text: "Leads the company and works as a Senior Full Stack Developer on the systems it builds.",
    },
    {
      title: "Software Developer",
      org: "Kanenus Technologies",
      period: "2024–2026",
      text: "",
    },
  ],

  education: {
    degree: "B.Sc. Software Engineering and Computing Technology",
    school: "Addis Ababa University",
    institute: "Addis Ababa Institute of Technology",
    schoolShort: "AAU",
    instituteShort: "AAiT",
    period: "2019–2024",
    start: "2019",
    end: "2024",
    /** Final-year (graduation) project. */
    project: {
      name: "BioFlex",
      href: "/portfolio/bioflex",
      partner: "Ethiopian Artificial Intelligence Institute",
    },
  },

  expertise: ["National-scale data platforms", "Enterprise systems (ERP)", "Government digital services", "System architecture"],

  stack: [
    "TypeScript", "React", "Next.js", "Node.js", "NestJS", "Python", "PostgreSQL", "MySQL",
    "Redis", "Docker", "REST APIs", "CI/CD", "AWS & DevOps",
  ],

  profiles: [
    { label: "GitHub", handle: "oumburs9", href: "https://github.com/oumburs9" },
    { label: "LinkedIn", handle: "oumburs9", href: "https://www.linkedin.com/in/oumburs9/" },
  ],
} as const;

/** The four questions people (and AI assistants) ask about him, answered from the facts above. */
export const jabirFaq = [
  {
    q: "Who is Jabir Esmael?",
    a: `${jabir.summary[0]} He is also known as ${jabir.alternateName.join(" and ")}.`,
  },
  {
    q: "What company did Jabir Esmael found?",
    a: `Jabir Esmael is the founder and CEO of ${jabir.company}, a software engineering company based in ${jabir.location.city}, ${jabir.location.country}. Its website is arkisolutions.com.`,
  },
  {
    q: "Where did Jabir Esmael study?",
    a: `He studied at ${jabir.education.school} (${jabir.education.institute}) from ${jabir.education.start} to ${jabir.education.end} and holds a ${jabir.education.degree}. His final-year project, ${jabir.education.project.name}, was done with the ${jabir.education.project.partner}.`,
  },
  {
    q: "What technologies does Jabir Esmael work with?",
    a: `He works with ${jabir.stack.slice(0, -1).join(", ")} and ${jabir.stack.at(-1)}, on national-scale data platforms, enterprise systems (ERP), government digital services and system architecture.`,
  },
];
