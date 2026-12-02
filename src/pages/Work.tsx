import { EntryList } from '../components/EntryList';
import { Meta } from '../components/Meta';
import { projects } from '../content/work';
import { sitemap } from '../content/sitemap';

/** Every project, newest first. */
export const Work = () => (
  <>
    <Meta title="Work" description={`Projects by ${sitemap.name}.`} />
    <h1>Work</h1>
    <div className="section">
      <EntryList
        entries={projects.map((project) => ({
          meta: project.year,
          title: project.title,
          to: `/work/${project.slug}`,
          summary: project.summary,
          aside: project.type,
        }))}
      />
    </div>
  </>
);
