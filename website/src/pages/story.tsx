import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './content-pages.module.css';

export default function StoryPage(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const songUrl = useBaseUrl('/media/story.mpeg');
  const sk = i18n.currentLocale === 'sk';
  return (
    <Layout title={sk ? 'Ako to všetko začalo' : 'Wie alles begann'}>
      <main className={styles.storyPage}>
        <p className={styles.storyEyebrow}>{sk ? 'Náš príbeh' : 'Unsere Geschichte'}</p>
        <h1>{sk ? 'Ako to všetko začalo' : 'Wie alles begann'}</h1>
        <blockquote>GSTFT<br /><span>God Save the Fucking Tinder!</span></blockquote>
        <section>
          <p>{sk ? 'Toto miesto je rezervované pre váš autentický príbeh.' : 'Dieser Platz ist für unsere echte gemeinsame Geschichte reserviert.'}</p>
        </section>
        <section className={styles.song}>
          <h2>{sk ? 'Naša pieseň' : 'Unser Song'}</h2>
          <audio controls preload="metadata">
            <source src={songUrl} type="audio/mpeg" />
            {sk ? 'Váš prehliadač nepodporuje prehrávanie zvuku.' : 'Dein Browser unterstützt keine Audiowiedergabe.'}
          </audio>
        </section>
      </main>
    </Layout>
  );
}
