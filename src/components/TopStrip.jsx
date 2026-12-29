import { buildUrl, followLink } from '../hooks/useRoute';
import { LANGUAGES, useI18n } from '../i18n';

const SOURCE_URL = 'https://elgherbal.org/en/dashboards/2';

/** The navy strip at the top of every page: the data source and the language switch. */
export default function TopStrip({ route, onSwitchLang }) {
  const { lang, t } = useI18n();
  const otherLang = lang === 'en' ? 'ar' : 'en';

  return (
    <div className="top-strip">
      <div className="container top-strip__inner">
        <a href={SOURCE_URL}>{t('dataSource')}</a>
        <a
          href={buildUrl(otherLang, route.path, route.hash)}
          className="top-strip__lang"
          lang={otherLang}
          hrefLang={otherLang}
          aria-label={t('otherLanguageLabel')}
          onClick={(event) => followLink(event, () => onSwitchLang(otherLang))}
        >
          {LANGUAGES[otherLang].name}
        </a>
      </div>
    </div>
  );
}
