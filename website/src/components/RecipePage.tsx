import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {contributors, recipes, relationshipLabels} from '@site/src/data/content';
import styles from '@site/src/pages/content-pages.module.css';

function markdownToHtml(markdown: string) {
  return markdown.split('\n').map((line, index) => {
    if (!line.trim()) return null;
    if (line.startsWith('# ')) return <h1 key={index}>{line.slice(2)}</h1>;
    if (line.startsWith('## ')) return <h2 key={index}>{line.slice(3)}</h2>;
    if (line.startsWith('- ')) return <div className={styles.ingredient} key={index}>{line.slice(2)}</div>;
    if (/^\d+\.\s/.test(line)) return <div className={styles.step} key={index}>{line}</div>;
    return <p key={index}>{line}</p>;
  });
}

export default function RecipePage({routeRecipe}: {routeRecipe: {id: string}}): ReactNode {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale === 'sk' ? 'sk' : 'de';
  const recipe = recipes.find((item) => item.id === routeRecipe.id);
  if (!recipe) throw new Error(`Unknown recipe: ${routeRecipe.id}`);
  const text = recipe.content[locale];

  async function copyRecipe() {
    await navigator.clipboard.writeText(text.replace(/^#.*\n?/gm, '').replace(/^\d+\.\s/gm, '').trim());
  }

  return (
    <Layout title={recipe.title[locale]}>
      <main className={styles.recipePage}>
        <header>
          <p>{locale === 'sk' ? 'Recept' : 'Rezept'}{recipe.id.startsWith('demo-') ? ' · DEMO' : ''}</p>
          <h1>{recipe.title[locale]}</h1>
          {recipe.contributors?.map((relation) => {
            const person = contributors.find((item) => item.id === relation.id);
            if (!person) throw new Error(`Unknown contributor: ${relation.id}`);
            return (
              <p key={`${relation.id}-${relation.relationship}`}>
                {relationshipLabels[relation.relationship][locale]}:{' '}
                <Link to={`/gaeste/${person.id}`}>{person.displayName}</Link>
              </p>
            );
          })}
        </header>
        <div className={styles.recipeActions}>
          <button type="button" onClick={copyRecipe}>{locale === 'sk' ? 'Kopírovať recept' : 'Rezept kopieren'}</button>
          <button type="button" onClick={() => window.print()}>{locale === 'sk' ? 'Tlačiť' : 'Drucken'}</button>
        </div>
        <article className={styles.recipeText}>{markdownToHtml(text)}</article>
        <section className={styles.original}>
          <h2>{locale === 'sk' ? 'Pôvodný rukopis' : 'Original-Handschrift'}</h2>
          <p>{locale === 'sk' ? 'Obrázok sa pridá do tohto adresára.' : 'Das Bild wird in diesen Ordner gelegt.'}</p>
          <div className={styles.originalPlaceholder}>Original</div>
        </section>
      </main>
    </Layout>
  );
}
