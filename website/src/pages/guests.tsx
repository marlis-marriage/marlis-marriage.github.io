import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import WeddingGallery from '@site/src/components/WeddingGallery';
import {contributors, recipesForContributor} from '@site/src/data/content';
import styles from './content-pages.module.css';

export default function GuestsPage(): ReactNode {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'sk' ? 'sk' : 'de';
  const people = contributors.filter((person) => person.type === 'person');

  return (
    <Layout title={locale === 'sk' ? 'Naši hostia' : 'Unsere Gäste'}>
      <main className={styles.page}>
        <header className={styles.heading}>
          <p>{locale === 'sk' ? 'Spomienky na našu svadbu' : 'Erinnerungen an unsere Hochzeit'}</p>
          <h1>{locale === 'sk' ? 'Naši hostia' : 'Unsere Gäste'}</h1>
        </header>
        <WeddingGallery locale={locale} />
        <section className={styles.contributorList}>
          <h2>{locale === 'sk' ? 'Zoznam hostí' : 'Alle Gäste'}</h2>
          <ul>
            {people.map((person) => (
              <li key={person.id}>
                <Link to={`/guests/${person.id}`}>{person.displayName}</Link>
                {person.id.startsWith('demo-') && ' · DEMO'}
                {recipesForContributor(person.id).map((recipe) => (
                  <span key={recipe.id}> · <Link to={`/recipes/${recipe.id}`}>{recipe.title[locale]}</Link></span>
                ))}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </Layout>
  );
}
