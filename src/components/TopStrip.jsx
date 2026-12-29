import { buildUrl, followLink } from '../hooks/useRoute';
import { LANGUAGES, useI18n } from '../i18n';

/** The navy strip at the top of every page, with the language switch. */
export default function TopStrip({ route, onSwitchLang }) {
  const { lang, t } = useI18n();
  const otherLang = lang === 'en' ? 'ar' : 'en';

  return (
    <div className="top-strip">
      <div className="container top-strip__inner">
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
