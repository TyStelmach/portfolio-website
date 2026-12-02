import type { MDXContent } from 'mdx/types';
import { useEffect, useState } from 'react';
import { CodeBlock } from './CodeBlock';
import { Diagram } from './Diagram';
import { Figure } from './Figure';

export type MdxModule = { default: MDXContent };
export type MdxLoader = () => Promise<MdxModule>;

const components = { pre: CodeBlock, Figure, Diagram };

/**
 * Loads one page's MDX only when that page is shown, so visitors don't download every
 * write-up up front. Renders nothing until it arrives, or if the page has no file yet.
 */
export const Mdx = ({ load }: { load?: MdxLoader }) => {
  const [Body, setBody] = useState<MDXContent | null>(null);

  useEffect(() => {
    let current = true;
    setBody(null);
    load?.().then((module) => current && setBody(() => module.default));
    return () => {
      current = false;
    };
  }, [load]);

  return (
    Body && (
      <div className="prose">
        <Body components={components} />
      </div>
    )
  );
};
