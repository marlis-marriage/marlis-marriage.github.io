import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import content from '@site/src/data/generated-content.json';
import styles from './content-pages.module.css';

export default function RecipesPage(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'sk' ? 'sk' : 'de';
  const sk = locale === 'sk';

  return (
    <Layout title={sk ? 'Recepty' : 'Rezepte'}>
      <main className={styles.page}>
        <header className={styles.heading}>
          <p>{sk ? 'Svadobná kuchárska kniha' : 'Unsere Hochzeitskochbuch'}</p>
          <h1>{sk ? 'Recepty' : 'Rezepte'}</h1>
        </header>
        <div className={styles.notice}>
          {sk ? 'Ukážkové údaje — tieto recepty nie sú autentické.' : 'Demonstrationsdaten — diese Rezepte sind nicht authentisch.'}
        </div>
        <div className={styles.recipeGrid}>
          {content.recipes.map((recipe) => (
            <Link key={recipe.id} className={styles.recipeCard} to={`/rezepte/${recipe.id}`}>
              <span>{recipe.category}</span>
              <h2>{recipe.title[locale]}</h2>
              <p>{sk ? 'Recept si pozrieť' : 'Rezept ansehen'} →</p>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}
