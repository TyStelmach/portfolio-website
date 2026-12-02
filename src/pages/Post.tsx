import { Link, useParams } from 'react-router-dom';
import { MetaRow } from '../components/MetaRow';
import { PrevNext } from '../components/PrevNext';
import { posts } from '../content/writing';
import { NotFound } from './NotFound';

/** One post. Header comes from `writing.ts`; the body arrives with MDX in step 5. */
export const Post = () => {
  const { slug } = useParams();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return <NotFound />;

  const post = posts[index];
  const prev = posts[index - 1];
  const next = posts[index + 1];

  return (
    <article>
      <p className="breadcrumb">
        <Link to="/writing">Writing</Link> / {post.title}
      </p>
      <h1>{post.title}</h1>
      <p className="lede">{post.summary}</p>
      <MetaRow
        items={[
          ['Date', post.date],
          ['Reading time', post.readTime],
        ]}
      />
      <p>TODO: post body</p>
      <PrevNext
        prev={prev && { to: `/writing/${prev.slug}`, title: prev.title }}
        next={next && { to: `/writing/${next.slug}`, title: next.title }}
      />
    </article>
  );
};
