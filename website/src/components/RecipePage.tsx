import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {contributors, recipes, relationshipLabels} from '@site/src/data/content';
import ContributorAvatar from './ContributorAvatar';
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
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const locale = i18n.currentLocale === 'sk' ? 'sk' : 'de';
  const recipe = recipes.find((item) => item.id === routeRecipe.id);
  const originalUrl = useBaseUrl(recipe?.originalImage || '/');
  if (!recipe) throw new Error(`Unknown recipe: ${routeRecipe.id}`);
  const text = recipe.content[locale];

  async function copyRecipe() {
    try {
      const cleanText = text.replace(/^#{1,6}\s+/gm, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/(\*\*|__|~~|`)/g, '').trim();
      await navigator.clipboard.writeText(cleanText);
      setCopyStatus('success');
    } catch {
      setCopyStatus('error');
    }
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
              <div className={styles.recipeContributor} key={`${relation.id}-${relation.relationship}`}>
                <Link className={styles.recipeAvatar} to={`/guests/${person.id}`}>
                  <ContributorAvatar person={person} locale={locale} />
                </Link>
                <p>{relationshipLabels[relation.relationship][locale]}:{' '}
                  <Link to={`/guests/${person.id}`}>{person.displayName}</Link>
                </p>
              </div>
            );
          })}
        </header>
        <div className={styles.recipeActions}>
          <button type="button" onClick={copyRecipe}>{locale === 'sk' ? 'Kopírovať recept' : 'Rezept kopieren'}</button>
          <button type="button" onClick={() => window.print()}>{locale === 'sk' ? 'Tlačiť' : 'Drucken'}</button>
        </div>
        <p role="status">
          {copyStatus === 'success' && (locale === 'sk' ? 'Recept bol skopírovaný.' : 'Rezept wurde kopiert.')}
          {copyStatus === 'error' && (locale === 'sk' ? 'Kopírovanie zlyhalo. Označte text a skopírujte ho ručne.' : 'Kopieren fehlgeschlagen. Bitte den Text markieren und manuell kopieren.')}
        </p>
        <article className={styles.recipeText}>{markdownToHtml(text)}</article>
        <section className={styles.original}>
          <h2>{locale === 'sk' ? 'Pôvodný rukopis' : 'Original-Handschrift'}</h2>
          {recipe.originalImage ? (
            <a href={originalUrl} target="_blank" rel="noopener noreferrer">
              <img className={styles.originalImage} src={originalUrl} loading="lazy"
                alt={locale === 'sk' ? `Zväčšiť pôvodný recept: ${recipe.title[locale]}` : `Originalrezept vergrößern: ${recipe.title[locale]}`} />
            </a>
          ) : (
            <p>{locale === 'sk' ? 'Pôvodný obrázok zatiaľ nie je k dispozícii.' : 'Das Originalbild ist noch nicht verfügbar.'}</p>
          )}
        </section>
      </main>
    </Layout>
  );
}
