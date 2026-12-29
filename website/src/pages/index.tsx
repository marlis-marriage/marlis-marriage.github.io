import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {gallery} from '@site/src/data/content';
import styles from './index.module.css';

export default function Home(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'sk' ? 'sk' : 'de';
  const sk = locale === 'sk';
  const posterUrl = useBaseUrl(gallery.image || '/img/demo-guest-avatar.svg');
  const title = sk ? 'Okamihy, ktoré ostávajú' : 'Momente, die bleiben';
  const intro = sk
    ? 'Recepty, kresby a príbehy z jednej cesty, ktorá sa začala potiahnutím prsta.'
    : 'Rezepte, Zeichnungen und Geschichten aus einer Reise, die mit einem Swipe begann.';

  return (
    <Layout title={title} description={intro}>
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <p className={styles.identity}>GSTFT</p>
            <p className={styles.motto}>God Save the Fucking Tinder!</p>
            <h1>{title}</h1>
            <p className={styles.intro}>{intro}</p>
            <Link className={styles.primaryButton} to="/story">{sk ? 'Náš príbeh a pieseň' : 'Unsere Geschichte & unser Song'} <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className={styles.feature}>
          <div className={styles.featureText}>
            <p className={styles.eyebrow}>01 / {sk ? 'Naši hostia' : 'Unsere Gäste'}</p>
            <h2>{sk ? 'Tváre našej svadby' : 'Die Gesichter unserer Hochzeit'}</h2>
            <p>{sk ? 'Ručne kreslené portréty a spomienky našich hostí.' : 'Handgezeichnete Porträts und Erinnerungen unserer Gäste.'}</p>
            <Link className={styles.textLink} to="/guests">{sk ? 'Otvoriť galériu' : 'Galerie entdecken'} →</Link>
          </div>
          <Link to="/guests" className={styles.posterPreview}>
            {gallery.image ? (
              <img src={posterUrl} alt={gallery.alt[locale]} loading="lazy" />
            ) : (
              <span>{sk ? 'Svadobný plagát · zástupné miesto' : 'Hochzeitsplakat · Platzhalter'}</span>
            )}
          </Link>
        </section>

        <section className={styles.memoryGrid}>
          <Link className={styles.memoryCard} to="/recipes">
            <span className={styles.cardNumber}>02 / {sk ? 'Recepty' : 'Rezepte'}</span>
            <h2>{sk ? 'Chute a spomienky' : 'Rezepte voller Erinnerungen'}</h2>
            <p>{sk ? 'Napísané rukou, zachované digitálne.' : 'Handgeschrieben, digital bewahrt.'}</p>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.memoryCard} to="/family">
            <span className={styles.cardNumber}>03 / {sk ? 'Rodina' : 'Familie'}</span>
            <h2>{sk ? 'Naša rodina' : 'Unsere Familie'}</h2>
            <p>{sk ? 'Ľudia, zvieratá a spoločné spomienky.' : 'Menschen, Tiere und gemeinsame Erinnerungen.'}</p>
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
    </Layout>
  );
}
