import styles from './MetaRow.module.scss';

/** Labeled facts between two rules, such as Type / Role / Stack on a project page. */
export const MetaRow = ({ items }: { items: [label: string, value: string][] }) => (
  <dl className={styles.row}>
    {items.map(([label, value]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);
