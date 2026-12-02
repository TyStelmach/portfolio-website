import { Meta } from '../components/Meta';
import { resume } from '../content/resume';
import { sitemap } from '../content/sitemap';
import styles from './Resume.module.scss';

/** HTML résumé from `resume.ts`, with the PDF for download. Prints on one page without the sidebar. */
export const Resume = () => (
  <article>
    <Meta title="Résumé" description={`Résumé of ${sitemap.name}.`} />
    <h1>Résumé</h1>
    <div className={styles.bar}>
      <span>Updated {resume.updated} · 1 page</span>
      <a href="/resume.pdf" download>
        Download PDF
      </a>
    </div>

    <section className="section" aria-labelledby="resume-experience">
      <h2 id="resume-experience">Experience</h2>
      {resume.experience.map((job, index) => (
        <div key={index} className={styles.job}>
          <h3>
            {job.title}, {job.company}
          </h3>
          <p className={styles.dates}>{job.dates}</p>
          <ul>
            {job.bullets.map((bullet, bulletIndex) => (
              <li key={bulletIndex}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>

    <section className="section" aria-labelledby="resume-skills">
      <h2 id="resume-skills">Skills</h2>
      <dl className={styles.skills}>
        {resume.skills.map((skill) => (
          <div key={skill.group}>
            <dt>{skill.group}</dt>
            <dd>{skill.items}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="section" aria-labelledby="resume-education">
      <h2 id="resume-education">Education</h2>
      {resume.education.map((school, index) => (
        <div key={index} className={styles.job}>
          <h3>{school.school}</h3>
          <p className={styles.dates}>
            {school.detail} · {school.dates}
          </p>
        </div>
      ))}
    </section>
  </article>
);
