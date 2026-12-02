import { Link, NavLink, useLocation } from "react-router-dom";
import { Wordmark } from "./Wordmark";
import { sitemap }  from "../content/sitemap";
import styles from "./Sidebar.module.scss";

const sections = [
  { to: '/work', label: 'Work' },
  // { to: '/experience/hubspot', label: 'Experience' },
  // { to: '/writing', label: 'Writing' },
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
        <div className={styles.contact}>
          <p className={styles.label} id="contact-label">
            Contact
          </p>
          <ul className={styles.links} aria-labelledby="contact-label">
            <li>
              <a href={`mailto:${sitemap.email}`}>{sitemap.email}</a>
            </li>
            <li>
              <a href={sitemap.github}>GitHub</a>
            </li>
            <li>
              <a href={sitemap.linkedin}>LinkedIn</a>
            </li>
            <li>
              <NavLink to="/resume">Résumé</NavLink>
            </li>
          </ul>
        </div>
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