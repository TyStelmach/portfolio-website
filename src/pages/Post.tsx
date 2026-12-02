import { Link, useParams } from 'react-router-dom';
import { Mdx, type MdxModule } from '../components/Mdx';
import { Meta } from '../components/Meta';
import { MetaRow } from '../components/MetaRow';
import { PrevNext } from '../components/PrevNext';
import { posts } from '../content/writing';
import { NotFound } from './NotFound';

const bodies = import.meta.glob<MdxModule>('../content/posts/*.mdx');

/** One post. Header comes from `writing.ts`; the body is `posts/<slug>.mdx`. */
export const Post = () => {
  const { slug } = useParams();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return <NotFound />;

  const post = posts[index];
  const prev = posts[index - 1];
  const next = posts[index + 1];

  return (
    <article>
      <Meta title={post.title} description={post.summary} />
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
      <Mdx load={bodies[`../content/posts/${post.slug}.mdx`]} />
      <PrevNext
        prev={prev && { to: `/writing/${prev.slug}`, title: prev.title }}
        next={next && { to: `/writing/${next.slug}`, title: next.title }}
      />
    </article>
  );
};
