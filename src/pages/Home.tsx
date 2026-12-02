import { Link } from 'react-router-dom';
import { Meta } from '../components/Meta';
import { roles } from '../content/experience';
import { sitemap } from '../content/sitemap';
import { projects } from '../content/work';
import { posts } from '../content/writing';
import styles from './Home.module.scss';

/** Intro, a few projects, the role history and the latest posts. */
export const Home = () => (
  <>
    <Meta description={sitemap.description} />
    <h1>TODO: Headline</h1>
    <p className="lede">TODO: subhead/summary</p>

    <section className="section" aria-labelledby="home-work">
      <h2 className="label" id="home-work">
        Work
      </h2>
      <ul className={styles.projects}>
        {projects.slice(0, 3).map((project) => (
          <li key={project.slug}>
            <p className={styles.title}>
              <Link to={`/work/${project.slug}`}>{project.title}</Link>{' '}
              <span className={styles.note}>({project.type})</span>
            </p>
            <p className={styles.summary}>{project.summary}</p>
          </li>
        ))}
      </ul>
      <p className={styles.more}>
        <Link to="/work">All work</Link>
      </p>
    </section>

    <section className="section" aria-labelledby="home-experience">
      <h2 className="label" id="home-experience">
        Experience
      </h2>
      <ul className={styles.roles}>
        {roles.map((role, index) => (
          <li key={index} className={styles.role}>
            <span className={styles.note}>
              {role.start}–{role.end}
            </span>
            <span>
              <strong>
                {index === 0 ? <Link to="/experience/hubspot">{role.company}</Link> : role.company}
              </strong>
              , {role.title}
            </span>
          </li>
        ))}
      </ul>
    </section>

    <section className="section" aria-labelledby="home-writing">
      <h2 className="label" id="home-writing">
        Writing
      </h2>
      <ul className={styles.projects}>
        {posts.slice(0, 2).map((post) => (
          <li key={post.slug}>
            <p className={styles.title}>
              <Link to={`/writing/${post.slug}`}>{post.title}</Link>
            </p>
            <p className={styles.date}>{post.date}</p>
          </li>
        ))}
      </ul>
    </section>
  </>
);
