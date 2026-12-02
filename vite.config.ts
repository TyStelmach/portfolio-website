import mdx from '@mdx-js/rollup';
import rehypeShiki from '@shikijs/rehype';
import react from '@vitejs/plugin-react';
import remarkGfm from 'remark-gfm';
import type { ShikiTransformer, ThemeRegistration } from 'shiki';
import { defineConfig } from 'vite';

// Ink-only syntax colors: no red in code, so red keeps meaning "link" and "prompt"
const ink: ThemeRegistration = {
  name: 'ink',
  type: 'light',
  colors: { 'editor.background': '#f8f7f4', 'editor.foreground': '#111111' },
  tokenColors: [
    { scope: ['keyword', 'storage', 'keyword.operator.new'], settings: { fontStyle: 'bold' } },
    { scope: ['string', 'string.quoted'], settings: { foreground: '#555555' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#767676', fontStyle: 'italic' } },
  ],
};

const terminals = new Set(['sh', 'bash', 'shell', 'console']);

/** Gives `pre` its fence title and language, and tags prompt, output and diff lines for CodeBlock. */
const codeBlockData: ShikiTransformer = {
  pre(node) {
    const meta = this.options.meta as { title?: string } | undefined;
    node.properties['data-lang'] = this.options.lang;
    if (meta?.title) node.properties['data-title'] = meta.title;
  },
  line(node, number) {
    const text = this.source.split('\n')[number - 1] ?? '';
    if (terminals.has(this.options.lang) && text.startsWith('$ ')) {
      this.addClassToHast(node, 'prompt');
      dropChars(node, 2);
    } else if (terminals.has(this.options.lang) && /^\$ /m.test(this.source)) {
      // Command output: plain muted text, not shell syntax
      this.addClassToHast(node, 'output');
      for (const child of node.children) if (child.type === 'element') delete child.properties.style;
    }
    if (this.options.lang === 'diff' && text.startsWith('+')) this.addClassToHast(node, 'add');
    if (this.options.lang === 'diff' && text.startsWith('-')) this.addClassToHast(node, 'remove');
  },
};

/** Removes the first `count` characters of text inside a hast node (the typed `$ `, drawn by CSS instead). */
type Hast = { type: string; value?: string; children?: Hast[] };
const dropChars = (node: Hast, count: number): number => {
  if (node.type === 'text') {
    const taken = Math.min(count, node.value!.length);
    node.value = node.value!.slice(taken);
    return count - taken;
  }
  for (const child of node.children ?? []) if ((count = dropChars(child, count)) === 0) break;
  return count;
};

export default defineConfig({
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkGfm],
        remarkRehypeOptions: { footnoteLabelProperties: { className: ['visually-hidden'] } },
        rehypePlugins: [
          [
            rehypeShiki,
            {
              theme: ink,
              defaultLanguage: 'text',
              lazy: true,
              addLanguageClass: false,
              parseMetaString: (meta: string) =>
                Object.fromEntries([...meta.matchAll(/(\w+)="([^"]*)"/g)].map(([, key, value]) => [key, value])),
              transformers: [codeBlockData],
            },
          ],
        ],
      }),
    },
    react(),
    {
      // Start downloading body text's font with the HTML instead of after the CSS arrives
      name: 'preload-inter',
      transformIndexHtml: {
        order: 'post',
        handler: (_html, { bundle }) => {
          const font = Object.keys(bundle ?? {}).find((file) => /inter-latin-400-normal-.*\.woff2$/.test(file));
          return font
            ? [{ tag: 'link', attrs: { rel: 'preload', href: `/${font}`, as: 'font', type: 'font/woff2', crossorigin: '' } }]
            : [];
        },
      },
    },
  ],
});
