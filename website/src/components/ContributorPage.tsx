import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {contributors, recipesForContributor} from '@site/src/data/content';
import styles from '@site/src/pages/content-pages.module.css';

export default function ContributorPage({routeContributor}: {routeContributor: {id: string}}): ReactNode {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'sk' ? 'sk' : 'de';
  const avatar = useBaseUrl('/img/demo-guest-avatar.svg');
  const contributor = contributors.find((item) => item.id === routeContributor.id);
  if (!contributor) throw new Error(`Unknown contributor: ${routeContributor.id}`);
  const relatedRecipes = recipesForContributor(contributor.id);

  return (
    <Layout title={contributor.displayName}>
      <main className={styles.page}>
        <article className={styles.contributorDetail}>
          {contributor.type === 'person' ? (
            <img className={styles.guestPortraitImage} src={avatar} alt={locale === 'sk' ? 'Ukážkový avatar hosťa' : 'DEMO-Platzhalteravatar für einen Gast'} />
          ) : (
            <div className={styles.petPortrait} aria-hidden="true">♡</div>
          )}
          <h1>{contributor.displayName}</h1>
          {contributor.id.startsWith('demo-') && <p>DEMO</p>}
          <h2>{locale === 'sk' ? 'Súvisiace recepty' : 'Zugehörige Rezepte'}</h2>
          {relatedRecipes.length ? (
            <ul className={styles.relatedRecipes}>
              {relatedRecipes.map((recipe) => (
                <li key={recipe.id}><Link to={`/rezepte/${recipe.id}`}>{recipe.title[locale]}</Link></li>
              ))}
            </ul>
          ) : (
            <p>{locale === 'sk' ? 'Zatiaľ žiadne recepty.' : 'Noch keine Rezepte.'}</p>
          )}
        </article>
      </main>
    </Layout>
  );
}
