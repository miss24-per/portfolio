export type Project = {
  slug: string;
  title: string;
  overview: string;
  problem: string;
  whyInteresting: string;
  thoughtProcess: string;
  solution: string;
  tech: string[];
  results: string;
  learned: string;
  improve: string;
  github: string;
  demo: string;
};

// PLACEHOLDERS: replace with your real projects. Only write results that are true.
export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project title one",
    overview: "PLACEHOLDER: a short overview of the project.",
    problem: "PLACEHOLDER: what problem were you trying to solve?",
    whyInteresting: "PLACEHOLDER: why was this problem interesting?",
    thoughtProcess: "PLACEHOLDER: how did you think about it?",
    solution: "PLACEHOLDER: what solution did you build?",
    tech: ["Technology one", "Technology two"],
    results: "PLACEHOLDER: real results only.",
    learned: "PLACEHOLDER: what did you learn?",
    improve: "PLACEHOLDER: what would you improve?",
    github: "#",
    demo: "#",
  },
  {
    slug: "project-two",
    title: "Project title two",
    overview: "PLACEHOLDER: a short overview of the project.",
    problem: "PLACEHOLDER: what problem were you trying to solve?",
    whyInteresting: "PLACEHOLDER: why was this problem interesting?",
    thoughtProcess: "PLACEHOLDER: how did you think about it?",
    solution: "PLACEHOLDER: what solution did you build?",
    tech: ["Technology one", "Technology two"],
    results: "PLACEHOLDER: real results only.",
    learned: "PLACEHOLDER: what did you learn?",
    improve: "PLACEHOLDER: what would you improve?",
    github: "#",
    demo: "#",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);