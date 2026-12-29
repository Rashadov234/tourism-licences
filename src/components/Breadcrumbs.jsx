import { HOME_PATH, PAGES } from '../constants/pages';
import { buildUrl, followLink } from '../hooks/useRoute';
import { pick, useI18n } from '../i18n';

/**
 * The bar at the top of each subpage: a Back button to the overview, then the trail
 * "Site title › This page".
 */
export default function Breadcrumbs({ path, onNavigate }) {
  const { lang, t } = useI18n();
  const homeUrl = buildUrl(lang, HOME_PATH);
  const goHome = (event) => followLink(event, () => onNavigate(HOME_PATH));

  return (
    <nav className="container crumbs" aria-label={t('breadcrumb')}>
      <a href={homeUrl} className="crumbs__back" onClick={goHome}>
        <span aria-hidden="true">{t('backArrow')}</span> {t('back')}
      </a>
      <ol className="crumbs__trail">
        <li>
          <a href={homeUrl} onClick={goHome}>
            {pick(PAGES[HOME_PATH].title, lang)}
          </a>
        </li>
        <li aria-current="page">{pick(PAGES[path].title, lang)}</li>
      </ol>
    </nav>
  );
}
