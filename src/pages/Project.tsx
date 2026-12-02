import { Link, useParams } from 'react-router-dom';
import { MetaRow } from '../components/MetaRow';
import { PrevNext } from '../components/PrevNext';
import { projects } from '../content/work';
import { NotFound } from './NotFound';

/** One project. Header and meta come from `work.ts`; the write-up arrives with MDX in step 5. */
export const Project = () => {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return <NotFound />;

  const project = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article>
      <p className="breadcrumb">
        <Link to="/work">Work</Link> / {project.title}
      </p>
      <h1>{project.title}</h1>
      <p className="lede">{project.summary}</p>
      <MetaRow
        items={[
          ['Type', project.type],
          ['Role', project.role],
          ['Stack', project.stack],
        ]}
      />
      <p>TODO: write-up with Overview, Approach and Notes</p>
      <PrevNext
        prev={prev && { to: `/work/${prev.slug}`, title: prev.title }}
        next={next && { to: `/work/${next.slug}`, title: next.title }}
      />
    </article>
  );
};
