import {useState, type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {gallery, type Contributor, type Locale} from '@site/src/data/content';
import styles from './WeddingGallery.module.css';

export default function ContributorAvatar({person, locale}: {person: Contributor; locale: Locale}): ReactNode {
  const [dimensions, setDimensions] = useState<{width: number; height: number} | null>(null);
  const [loadError, setLoadError] = useState(false);
  const posterUrl = useBaseUrl(gallery.image || '/img/demo-guest-avatar.svg');
  const placeholderUrl = useBaseUrl('/img/demo-guest-avatar.svg');
  if (gallery.image && person.portrait) {
    const {x, y, width, height} = person.portrait;
    return (
      <>
        <img src={posterUrl} alt="" hidden onError={() => setLoadError(true)} onLoad={(event) => {
          setDimensions({width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight});
        }} />
        {dimensions ? (
          <svg className={styles.avatar}
            viewBox={`${x * dimensions.width / 100} ${y * dimensions.height / 100} ${width * dimensions.width / 100} ${height * dimensions.height / 100}`}
            role="img" aria-label={locale === 'sk' ? `Portrét: ${person.displayName}` : `Porträt: ${person.displayName}`}>
            <image href={posterUrl} width={dimensions.width} height={dimensions.height} />
          </svg>
        ) : <div className={styles.avatar} role={loadError ? 'status' : undefined}>
          {loadError && (locale === 'sk' ? 'Portrét sa nepodarilo načítať.' : 'Porträt konnte nicht geladen werden.')}
        </div>}
      </>
    );
  }
  return <img className={styles.avatar} src={placeholderUrl} alt={locale === 'sk' ? 'Ukážkový avatar' : 'DEMO-Platzhalteravatar'} />;
}
