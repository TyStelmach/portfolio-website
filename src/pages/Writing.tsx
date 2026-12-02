import { EntryList } from '../components/EntryList';
import { posts } from '../content/writing';

/** Every post, newest first. */
export const Writing = () => (
  <>
    <h1>Writing</h1>
    <div className="section">
      <EntryList
        entries={posts.map((post) => ({
          meta: post.date,
          title: post.title,
          to: `/writing/${post.slug}`,
          summary: post.summary,
          aside: post.readTime,
        }))}
      />
    </div>
  </>
);
