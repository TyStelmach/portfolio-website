export type Project = {
  slug: string;
  title: string;
  year: string;
  type: 'internal' | 'public' | 'ongoing';
  role: string;
  stack: string;
  summary: string;
};

/** Project list, newest first. Each slug has a write-up in `projects/<slug>.mdx` (step 5). */
export const projects: Project[] = [
  {
    slug: 'sample-project-one',
    title: 'TODO: project one',
    year: 'TODO',
    type: 'internal',
    role: 'TODO: role',
    stack: 'TODO: stack',
    summary: 'TODO: one-line summary',
  },
  {
    slug: 'sample-project-two',
    title: 'TODO: project two',
    year: 'TODO',
    type: 'public',
    role: 'TODO: role',
    stack: 'TODO: stack',
    summary: 'TODO: one-line summary',
  },
];
