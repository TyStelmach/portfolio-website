import { EntryList } from '../components/EntryList';
import { Mdx, type MdxModule } from '../components/Mdx';
import { Meta } from '../components/Meta';
import { MetaRow } from '../components/MetaRow';
import { roles } from '../content/experience';

const bodies = import.meta.glob<MdxModule>('../content/roles/hubspot.mdx');

/** The current role in detail, then earlier roles. The write-up is `roles/hubspot.mdx`. */
export const Experience = () => {
  const [current, ...earlier] = roles;

  return (
    <article>
      <Meta title={current.company} description={current.summary} />
      <p className="breadcrumb">Experience / {current.company}</p>
      <h1>{current.company}</h1>
      <p className="lede">{current.summary}</p>
      <MetaRow
        items={[
          ['Team', current.team],
          ['Role', current.title],
          ['Years', `${current.start}–${current.end}`],
        ]}
      />
      <Mdx load={bodies['../content/roles/hubspot.mdx']} />

      <section className="section" aria-labelledby="earlier">
        <h2 id="earlier">Earlier</h2>
        <EntryList
          entries={earlier.map((role) => ({
            meta: `${role.start}–${role.end}`,
            title: `${role.title}, ${role.company}`,
            summary: role.summary,
          }))}
        />
      </section>
    </article>
  );
};
