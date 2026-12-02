import { Link, NavLink, useLocation } from "react-router-dom";
import { Wordmark } from "./Wordmark";
import { sitemap }  from "../content/sitemap";
import styles from "./Sidebar.module.scss";

const sections = [
  { to: '/work', label: 'Work' },
  { to: '/experience/hubspot', label: 'Experience' },
  { to: '/writing', label: 'Writing' },
  { to: '/about', label: 'About' },
];

/**
 * The sidebar is a persistent component that is stuck to the left side of the page
 * Compresses to a non-fixed header in mobile viewports
 */
export const Sidebar = () => {
  const isHome = useLocation().pathname === '/';
  
  return (
    <div className={styles.sidebar}>
      <header>
        <Link to="/" className={styles.wordmark} aria-label={`${sitemap.name}, home`}>
          <Wordmark variant="stacked" className={styles.desktop} />
          <Wordmark variant={isHome ? 'twoLine' : 'oneLine'} className={styles.mobile} />
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <ul className={styles.links}>
            {sections.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to}>{label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <address className={styles.contact}>
          <p>
            Get in touch at <a href={`mailto:${sitemap.email}`}>{sitemap.email}</a>, or find me
            on <a href={sitemap.github}>GitHub</a> and <a href={sitemap.linkedin}>LinkedIn</a>.
          </p>
          <p>
            Read my <Link to="/resume">résumé</Link>.
          </p>
        </address>
      </header>
      <footer className={styles.copyright}>
        <p>
          © {sitemap.year} {sitemap.name}
        </p>
        <p>Updated {sitemap.updated}</p>
      </footer>
    </div>
  )
};