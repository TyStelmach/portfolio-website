import styles from './Diagram.module.scss';

type Props = {
  /** Box-drawing diagram for desktop. */
  wide: string;
  /** Vertical version of the same diagram for phones. */
  narrow: string;
  /** What the diagram shows, read by screen readers instead of the characters. */
  label: string;
};

/** An ASCII diagram that swaps to a vertical layout on narrow screens. */
export const Diagram = ({ wide, narrow, label }: Props) => (
  <div role="img" aria-label={label} className={styles.diagram}>
    <pre className={styles.wide}>{wide.trim()}</pre>
    <pre className={styles.narrow}>{narrow.trim()}</pre>
  </div>
);
