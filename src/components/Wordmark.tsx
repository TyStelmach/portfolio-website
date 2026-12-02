import styles from './Wordmark.module.scss';
import { wordmarkPaths } from './wordmarkPaths';

type Props = {
  variant: keyof typeof wordmarkPaths;
  className?: string;
};

/**
 * Graphical wordmark used as the logo.
 * Outlined word with a solid red copy behind it for a 3D effect.
 *
 * Hidden from screen readers; the link around it is read instead.
 * @param variant 'stacked' (desktop), 'twoLine' (mobile home) or 'oneLine' (other mobile pages)
 * @param className optional class for the svg element
 */
export const Wordmark = ({ variant, className }: Props) => {
  const { width, height, d } = wordmarkPaths[variant];
  
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
    >
      <path className={styles.back} d={d} />
      <path className={styles.front} d={d} />
    </svg>
  );
};