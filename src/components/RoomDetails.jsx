import { getLabel, getTypeLabel, LEGIBILITY } from '../constants/categories';
import { pick, useI18n } from '../i18n';
import { formatAddress, formatDate, getName, getOtherName } from '../utils/establishments';

/** Text that is always Arabic, as written in the registry. */
function ArabicText({ children }) {
  return (
    <span lang="ar" dir="rtl">
      {children}
    </span>
  );
}

/** One line of the details list. Falls back to "Not recorded" when there is no value. */
function Fact({ label, children }) {
  const { t } = useI18n();
  return (
    <>
      <dt>{label}</dt>
      <dd>{children || t('notRecorded')}</dd>
    </>
  );
}

export default function RoomDetails({
  establishment,
  position,
  total,
  onStep,
  onClose,
  onOpenCategory,
}) {
  const { lang, t } = useI18n();
  const { licenceNumber, classificationAr, investor, stars, legibility } = establishment;
  const address = formatAddress(establishment);
  const otherLang = lang === 'ar' ? 'en' : 'ar';

  /** A link that leaves the room and shows every establishment sharing this value. */
  const renderCategoryLink = (dimension, text) => (
    <button
      type="button"
      className="room__link"
      onClick={() => onOpenCategory(dimension, establishment[dimension])}
    >
      {text}
    </button>
  );

  return (
    <>
      <button type="button" className="pill room__close" aria-label={t('close')} onClick={onClose}>
        ×
      </button>
      <h2 id="room-name" className="room__name">
        {getName(establishment, lang)}
      </h2>
      <p className="room__name-other" lang={otherLang} dir="auto">
        {getOtherName(establishment, lang)}
      </p>
      {stars && (
        <span className="room__stars" aria-label={t('starsLabel', { count: stars })}>
          {'★'.repeat(stars)}
        </span>
      )}

      <dl className="room__facts">
        <Fact label={t('factLicence')}>{licenceNumber || t('notLegible')}</Fact>
        <Fact label={t('factDate')}>
          {formatDate(establishment.licenceDate, lang) || t('notLegible')}
        </Fact>
        <Fact label={t('factYear')}>{renderCategoryLink('year', establishment.year)}</Fact>
        <Fact label={t('factType')}>
          {renderCategoryLink('typeGroup', getTypeLabel(establishment.type, lang))}
        </Fact>
        <Fact label={t('factClassification')}>
          {renderCategoryLink(
            'classification',
            getLabel('classification', establishment.classification, lang),
          )}
        </Fact>
        <Fact label={t('factAsWritten')}>
          {classificationAr && <ArabicText>{classificationAr}</ArabicText>}
        </Fact>
        <Fact label={t('factGovernorate')}>
          {renderCategoryLink(
            'governorate',
            getLabel('governorate', establishment.governorate, lang),
          )}
        </Fact>
        <Fact label={t('factAddress')}>{address && <ArabicText>{address}</ArabicText>}</Fact>
        <Fact label={t('factInvestor')}>{investor && <ArabicText>{investor}</ArabicText>}</Fact>
        <Fact label={t('factLegibility')}>{pick(LEGIBILITY[legibility].shortLabel, lang)}</Fact>
      </dl>

      <div className="room__footer">
        <button type="button" className="pill" onClick={() => onStep(-1)}>
          {t('previous')}
        </button>
        <span className="room__position">{t('position', { position, total })}</span>
        <button type="button" className="pill" onClick={() => onStep(1)}>
          {t('next')}
        </button>
      </div>
    </>
  );
}
