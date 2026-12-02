import { Link } from 'react-router-dom';
import styles from './PrevNext.module.scss';

type Neighbor = { to: string; title: string };

/** Footer links to the items before and after this one, with a jump back to the top. */
export const PrevNext = ({ prev, next }: { prev?: Neighbor; next?: Neighbor }) => (
  <nav className={styles.row} aria-label="Previous and next">
    <div>
      {prev && (
        <Link to={prev.to}>
          <span className={styles.label}>Previous</span>
          {prev.title}
        </Link>
      )}
    </div>
    <a href="#top" className={styles.top}>
      Back to top
    </a>
    <div className={styles.next}>
      {next && (
        <Link to={next.to}>
          <span className={styles.label}>Next</span>
          {next.title}
        </Link>
      )}
    </div>
  </nav>
);
