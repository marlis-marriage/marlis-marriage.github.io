import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import content from '@site/src/data/generated-content.json';
import {recipesForContributor} from '@site/src/data/content';
import styles from './content-pages.module.css';

export default function GuestsPage(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const sk = i18n.currentLocale === 'sk';
  const demoAvatarUrl = useBaseUrl('/img/demo-guest-avatar.svg');
  const people = content.contributors.filter((item) => item.type === 'person');

  return (
    <Layout title={sk ? 'Naši hostia' : 'Unsere Gäste'}>
      <main className={styles.page}>
        <header className={styles.heading}>
          <p>{sk ? 'Portréty našich hostí' : 'Porträts unserer Gäste'}</p>
          <h1>{sk ? 'Naši hostia' : 'Unsere Gäste'}</h1>
        </header>
        <div className={styles.guestGrid}>
          {people.map((person) => {
            const relatedRecipes = recipesForContributor(person.id);
            return (
            <article className={styles.guestCard} id={`contributor-${person.id}`} key={person.id}>
              <img
                className={styles.guestPortraitImage}
                src={demoAvatarUrl}
                alt={sk ? 'Ukážkový avatar hosťa' : 'DEMO-Platzhalteravatar für einen Gast'}
              />
              <h2><Link to={`/gaeste/${person.id}`}>{person.displayName}</Link></h2>
              {person.id.startsWith('demo-') && <p>{sk ? 'Ukážkový prispievateľ' : 'Demo-Beitragende/r'}</p>}
              <h3>{sk ? 'Súvisiace recepty' : 'Zugehörige Rezepte'}</h3>
              {relatedRecipes.length > 0 ? (
                <ul className={styles.relatedRecipes}>
                  {relatedRecipes.map((recipe) => (
                    <li key={recipe.id}>
                      <Link to={`/rezepte/${recipe.id}`}>{recipe.title[sk ? 'sk' : 'de']}</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{sk ? 'Zatiaľ žiadne recepty.' : 'Noch keine Rezepte.'}</p>
              )}
            </article>
            );
          })}
        </div>
      </main>
    </Layout>
  );
}
