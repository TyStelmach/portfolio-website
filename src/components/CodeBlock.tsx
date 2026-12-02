import { useRef, useState, type ComponentProps } from 'react';
import styles from './CodeBlock.module.scss';

type Props = ComponentProps<'pre'> & { 'data-lang'?: string; 'data-title'?: string };

/**
 * Replaces every MDX `pre`. Shiki has already colored the code at build time; this adds the
 * label bar and a Copy button that leaves out terminal prompts, output and removed diff lines.
 */
export const CodeBlock = ({ 'data-lang': lang = 'text', 'data-title': title, ...pre }: Props) => {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    let lines = [...ref.current!.querySelectorAll('.line')];
    if (lines.some((line) => line.classList.contains('prompt'))) {
      lines = lines.filter((line) => line.classList.contains('prompt'));
    }
    let text = lines.map((line) => line.textContent ?? '');
    if (lang === 'diff') {
      text = text.filter((_, i) => !lines[i].classList.contains('remove')).map((line) => line.slice(1));
    }
    await navigator.clipboard.writeText(text.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className={styles.block}>
      <div className={styles.bar}>
        <span>{title ?? lang}</span>
        <button type="button" className={styles.copy} onClick={copy}>
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre {...pre} ref={ref} className={styles.pre} />
    </div>
  );
};
