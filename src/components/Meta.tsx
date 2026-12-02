import { sitemap } from '../content/sitemap';

type Props = {
  /** Page name, shown before the site name in the tab. Leave out on Home. */
  title?: string;
  description?: string;
};

/** Tab title and search description for one page. React 19 moves these into `<head>` and removes them on leave. */
export const Meta = ({ title, description }: Props) => (
  <>
    <title>{title ? `${title} — ${sitemap.name}` : sitemap.name}</title>
    {description && <meta name="description" content={description} />}
  </>
);
