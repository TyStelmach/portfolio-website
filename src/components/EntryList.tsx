import { Link } from 'react-router-dom';
import styles from './EntryList.module.scss';

export type Entry = {
  meta: string;
  title: string;
  to?: string;
  summary?: string;
  aside?: string;
};

/** Rows of date, title and summary, shared by the Work, Writing and Experience lists. */
export const EntryList = ({ entries }: { entries: Entry[] }) => (
  <ul className={styles.list}>
    {entries.map((entry, index) => (
      <li key={entry.to ?? index} className={styles.entry}>
        <span className={styles.meta}>{entry.meta}</span>
        <div>
          <p className={styles.title}>
            {entry.to ? <Link to={entry.to}>{entry.title}</Link> : entry.title}
          </p>
          {entry.summary && <p className={styles.summary}>{entry.summary}</p>}
        </div>
        {entry.aside && <span className={styles.meta}>{entry.aside}</span>}
      </li>
    ))}
  </ul>
);
