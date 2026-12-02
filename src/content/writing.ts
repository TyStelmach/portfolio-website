export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  readTime: string;
};

/** Posts, newest first. Each slug has a body in `posts/<slug>.mdx` (step 5). */
export const posts: Post[] = [
  {
    slug: 'sample-post',
    title: 'TODO: post title',
    date: 'TODO: date',
    summary: 'TODO: one-line summary',
    readTime: 'TODO',
  },
];
