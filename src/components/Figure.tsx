import styles from './Figure.module.scss';

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  /** The first screenshot on a page: red offset behind it, and loaded first. */
  lead?: boolean;
};

/** A bordered screenshot with a numbered caption. Numbers come from a CSS counter per article. */
export const Figure = ({ src, alt, width, height, caption, lead }: Props) => (
  <figure className={styles.figure}>
    <div className={lead ? styles.lead : undefined}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={lead ? 'eager' : 'lazy'}
        fetchPriority={lead ? 'high' : undefined}
        className={styles.image}
      />
    </div>
    <figcaption className={styles.caption}>{caption}</figcaption>
  </figure>
);
