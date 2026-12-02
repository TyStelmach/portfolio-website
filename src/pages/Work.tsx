import { EntryList } from '../components/EntryList';
import { projects } from '../content/work';

/** Every project, newest first. */
export const Work = () => (
  <>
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
