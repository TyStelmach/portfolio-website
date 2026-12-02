import { Mdx, type MdxModule } from '../components/Mdx';
import { Meta } from '../components/Meta';
import { sitemap } from '../content/sitemap';

const bodies = import.meta.glob<MdxModule>('../content/about.mdx');

/** Longer bio from `about.mdx`. */
export const About = () => (
  <>
    <Meta title="About" description={`About ${sitemap.name}.`} />
    <h1>About</h1>
    <p className="lede">TODO: bio</p>
    <Mdx load={bodies['../content/about.mdx']} />
  </>
);
