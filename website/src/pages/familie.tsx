import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import content from '@site/src/data/generated-content.json';
import {recipesForContributor} from '@site/src/data/content';
import styles from './content-pages.module.css';

export default function FamilyPage(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const sk = i18n.currentLocale === 'sk';
  return (
    <Layout title={sk ? 'Naša rodina' : 'Unsere Familie'}>
      <main className={styles.page}>
        <header className={styles.heading}>
          <p>{sk ? 'Ľudia a zvieratá' : 'Menschen und Tiere'}</p>
          <h1>{sk ? 'Naša rodina' : 'Unsere Familie'}</h1>
        </header>
        <div className={styles.familyGrid}>
          {content.contributors.filter((item) => item.type === 'pet').map((pet) => (
            <article className={styles.familyCard} id={`contributor-${pet.id}`} key={pet.id}>
              <div className={styles.petPortrait} aria-hidden="true">♡</div>
              <h2><Link to={`/gaeste/${pet.id}`}>{pet.displayName}</Link></h2>
              <p>{sk ? 'Spomienka na rodinného člena.' : 'Eine Erinnerung an ein Familienmitglied.'}</p>
              {recipesForContributor(pet.id).map((recipe) => (
                <p key={recipe.id}>
                  <Link to={`/rezepte/${recipe.id}`}>{recipe.title[sk ? 'sk' : 'de']}</Link>
                </p>
              ))}
            </article>
          ))}
        </div>
      </main>
    </Layout>
  );
}
