import { Link, useParams } from 'react-router-dom';
import { Mdx, type MdxModule } from '../components/Mdx';
import { Meta } from '../components/Meta';
import { MetaRow } from '../components/MetaRow';
import { PrevNext } from '../components/PrevNext';
import { projects } from '../content/work';
import { NotFound } from './NotFound';

const bodies = import.meta.glob<MdxModule>('../content/projects/*.mdx');

/** One project. Header and meta come from `work.ts`; the write-up is `projects/<slug>.mdx`. */
export const Project = () => {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return <NotFound />;

  const project = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article>
      <Meta title={project.title} description={project.summary} />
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
      <Mdx load={bodies[`../content/projects/${project.slug}.mdx`]} />
      <PrevNext
        prev={prev && { to: `/work/${prev.slug}`, title: prev.title }}
        next={next && { to: `/work/${next.slug}`, title: next.title }}
      />
    </article>
  );
};
