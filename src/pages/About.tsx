import { Mdx, type MdxModule } from '../components/Mdx';

const bodies = import.meta.glob<MdxModule>('../content/about.mdx');

/** Longer bio from `about.mdx`. */
export const About = () => (
  <>
    <h1>About</h1>
    <p className="lede">TODO: bio</p>
    <Mdx load={bodies['../content/about.mdx']} />
  </>
);
