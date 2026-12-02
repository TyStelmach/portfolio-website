import { Link } from 'react-router-dom';
import { Meta } from '../components/Meta';
import { Wordmark } from '../components/Wordmark';
import styles from './NotFound.module.scss';

/** Shown for unknown routes and unknown project or post slugs. */
export const NotFound = () => (
  <>
    <Meta title="Page not found" />
    <h1>
      <Wordmark variant="notFound" className={styles.digits} />
      <span className="visually-hidden">Page not found</span>
    </h1>
    <p className={`lede ${styles.message}`}>
      This page doesn't exist. Go <Link to="/">home</Link> or see the <Link to="/work">work</Link>.
    </p>
  </>
);
