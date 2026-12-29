import { PAGES } from '../constants/pages';
import { buildUrl, followLink } from '../hooks/useRoute';
import { pick, useI18n } from '../i18n';

const SUBPAGES = Object.entries(PAGES).filter(([, page]) => page.bannerCard);

/** The overview's banner: the headline, then one card per subpage. */
export default function Hero({ onNavigate }) {
  const { lang, t } = useI18n();

  return (
    <header className="hero">
      <div className="container hero__inner">
        <h1 className="hero__title">{t('headline')}</h1>

        <nav className="hero__pages" aria-label={t('morePages')}>
          {SUBPAGES.map(([path, { title, bannerCard }]) => (
            <a
              key={path}
              href={buildUrl(lang, path)}
              className="page-card"
              style={{ '--card-color': bannerCard.accentColor }}
              onClick={(event) => followLink(event, () => onNavigate(path))}
            >
              <b className="page-card__title">{pick(title, lang)}</b>
              <span className="page-card__caption">{pick(bannerCard.caption, lang)}</span>
              <span className="page-card__action">{t('openPage')}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
