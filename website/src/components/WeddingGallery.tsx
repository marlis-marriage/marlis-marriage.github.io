import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {TransformComponent, TransformWrapper} from 'react-zoom-pan-pinch';
import {contributors, gallery, recipesForContributor, type Locale} from '@site/src/data/content';
import ContributorAvatar from './ContributorAvatar';
import styles from './WeddingGallery.module.css';

const labels = {
  de: {
    missing: 'Platzhalter: Das Hochzeitsplakat wurde noch nicht zur Veröffentlichung freigegeben.',
    zoomIn: 'Vergrößern', zoomOut: 'Verkleinern', reset: 'Ansicht zurücksetzen',
    hint: 'Vergrößere das Bild und verschiebe es mit Maus oder Fingern. Wähle ein Porträt aus.',
    detail: 'Details ansehen', recipes: 'Zugehörige Rezepte', none: 'Noch keine Rezepte.',
    select: 'Porträt auswählen',
  },
  sk: {
    missing: 'Zástupné miesto: Svadobný plagát zatiaľ nebol schválený na zverejnenie.',
    zoomIn: 'Priblížiť', zoomOut: 'Oddialiť', reset: 'Obnoviť zobrazenie',
    hint: 'Priblížte a posúvajte obrázok myšou alebo prstami. Vyberte portrét.',
    detail: 'Zobraziť detail', recipes: 'Súvisiace recepty', none: 'Zatiaľ žiadne recepty.',
    select: 'Vybrať portrét',
  },
};

export default function WeddingGallery({locale}: {locale: Locale}): ReactNode {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const posterUrl = useBaseUrl(gallery.image || '/img/demo-guest-avatar.svg');
  const text = labels[locale];
  const people = contributors.filter((person) => person.type === 'person' && person.portrait);
  const selected = people.find((person) => person.id === selectedId);

  if (!gallery.image) {
    return <div className={styles.placeholder} role="note"><span>GSTFT</span><p>{text.missing}</p></div>;
  }

  return (
    <div>
      <p className={styles.hint}>{text.hint}</p>
      <TransformWrapper minScale={1} maxScale={5} wheel={{disabled: true}}
        doubleClick={{disabled: true}} panning={{excluded: [styles.hotspot]}}>
        {({zoomIn, zoomOut, resetTransform}) => (
          <>
            <div className={styles.controls}>
              <button type="button" onClick={() => zoomIn()}>{text.zoomIn}</button>
              <button type="button" onClick={() => zoomOut()}>{text.zoomOut}</button>
              <button type="button" onClick={() => resetTransform()}>{text.reset}</button>
            </div>
            <TransformComponent wrapperClass={styles.viewport} contentClass={styles.content}>
              <div className={styles.poster}>
                <img src={posterUrl} alt={gallery.alt[locale]} draggable={false} />
                {people.map((person) => person.portrait && (
                  <button key={person.id} type="button" className={styles.hotspot}
                    style={{left: `${person.portrait.x}%`, top: `${person.portrait.y}%`,
                      width: `${person.portrait.width}%`, height: `${person.portrait.height}%`}}
                    aria-label={`${text.select}: ${person.displayName}`}
                    aria-pressed={selectedId === person.id}
                    onClick={() => setSelectedId(person.id)} />
                ))}
              </div>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
      <div aria-live="polite">
        {selected && (
          <section className={styles.selection}>
            <ContributorAvatar person={selected} locale={locale} />
            <div>
              <h2>{selected.displayName}</h2>
              <h3>{text.recipes}</h3>
              {recipesForContributor(selected.id).length ? (
                <ul>
                  {recipesForContributor(selected.id).map((recipe) => (
                    <li key={recipe.id}><Link to={`/recipes/${recipe.id}`}>{recipe.title[locale]}</Link></li>
                  ))}
                </ul>
              ) : <p>{text.none}</p>}
              <Link to={`/guests/${selected.id}`}>{text.detail} →</Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
