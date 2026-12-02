import { EntryList } from '../components/EntryList';
import { MetaRow } from '../components/MetaRow';
import { roles } from '../content/experience';

/** The current role in detail, then earlier roles. The write-up arrives with MDX in step 5. */
export const Experience = () => {
  const [current, ...earlier] = roles;

  return (
    <article>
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
      <p>TODO: write-up by area</p>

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
