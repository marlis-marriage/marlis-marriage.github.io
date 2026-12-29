import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import content from '@site/src/data/generated-content.json';
import styles from './index.module.css';

const copy = {
  de: {
    eyebrow: 'Unsere Hochzeit & Familie',
    title: 'Momente, die bleiben',
    intro: 'Rezepte, Zeichnungen und Geschichten aus einer Reise, die mit einem Swipe begann.',
    story: 'Unsere Geschichte hören',
    recipes: 'Hochzeitsrezepte',
    guests: 'Unsere Gäste',
    family: 'Unsere Familie',
  },
  sk: {
    eyebrow: 'Naša svadba a rodina',
    title: 'Okamihy, ktoré ostávajú',
    intro: 'Recepty, kresby a príbehy z jednej cesty, ktorá sa začala potiahnutím prsta.',
    story: 'Počuť náš príbeh',
    recipes: 'Svadobné recepty',
    guests: 'Naši hostia',
    family: 'Naša rodina',
  },
};

export default function Home(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'sk' ? 'sk' : 'de';
  const text = copy[locale];

  return (
    <Layout title={text.title} description={text.intro}>
      <main>
        <section className={styles.hero}>
          <div className={styles.heroMark} aria-hidden="true">GSTFT</div>
          <p className={styles.eyebrow}>{text.eyebrow}</p>
          <h1>{text.title}</h1>
          <p className={styles.intro}>{text.intro}</p>
          <Link className={styles.primaryButton} to="/geschichte">{text.story}</Link>
        </section>

        <section className={styles.memoryGrid} aria-label={text.recipes}>
          <Link className={styles.memoryCard} to="/rezepte">
            <span className={styles.cardNumber}>01</span>
            <h2>{text.recipes}</h2>
            <p>{locale === 'de' ? 'Handgeschrieben, digital bewahrt.' : 'Napísané rukou, zachované digitálne.'}</p>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.memoryCard} to="/gaeste">
            <span className={styles.cardNumber}>02</span>
            <h2>{text.guests}</h2>
            <p>{locale === 'de' ? 'Zeichnungen voller Persönlichkeit.' : 'Kresby plné osobitosti.'}</p>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.memoryCard} to="/familie">
            <span className={styles.cardNumber}>03</span>
            <h2>{text.family}</h2>
            <p>{locale === 'de' ? 'Menschen, Tiere und gemeinsame Erinnerungen.' : 'Ľudia, zvieratá a spoločné spomienky.'}</p>
            <span aria-hidden="true">→</span>
          </Link>
        </section>

        {content.recipes.length > 0 && (
          <section className={styles.preview}>
            <p className={styles.eyebrow}>{locale === 'de' ? 'Demo-Inhalte' : 'Ukážkové obsahy'}</p>
            {content.recipes.map((recipe) => (
              <Link key={recipe.id} className={styles.recipePreview} to={`/rezepte/${recipe.id}`}>
                <span>{recipe.category}</span>
                <h2>{recipe.title[locale]}</h2>
              </Link>
            ))}
          </section>
        )}
      </main>
    </Layout>
  );
}
