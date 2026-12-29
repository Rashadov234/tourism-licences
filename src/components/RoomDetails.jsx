import { getLabel, LEGIBILITY } from '../constants/categories';
import { formatAddress, formatDate } from '../utils/establishments';

const NOT_LEGIBLE = 'Not legible in the source';

function ArabicText({ children }) {
  return (
    <span lang="ar" dir="rtl">
      {children}
    </span>
  );
}

/** One line of the details list. Falls back to "Not recorded" when there is no value. */
function Fact({ label, children }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{children || 'Not recorded'}</dd>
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
  const { licenceNumber, classificationAr, investor, stars, legibility } = establishment;
  const address = formatAddress(establishment);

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
      <button type="button" className="pill room__close" aria-label="Close" onClick={onClose}>
        ×
      </button>
      <h2 id="room-name" className="room__name">
        {establishment.nameEn}
      </h2>
      <p className="room__name-ar" lang="ar" dir="auto">
        {establishment.nameAr}
      </p>
      {stars && (
        <span className="room__stars" aria-label={`${stars} stars`}>
          {'★'.repeat(stars)}
        </span>
      )}

      <dl className="room__facts">
        <Fact label="Licence no.">{licenceNumber || NOT_LEGIBLE}</Fact>
        <Fact label="Date">{formatDate(establishment.licenceDate) || NOT_LEGIBLE}</Fact>
        <Fact label="Year">{renderCategoryLink('year', establishment.year)}</Fact>
        <Fact label="Type">{renderCategoryLink('group', establishment.type)}</Fact>
        <Fact label="Classification">
          {renderCategoryLink(
            'classification',
            getLabel('classification', establishment.classification),
          )}
        </Fact>
        <Fact label="As written">
          {classificationAr && <ArabicText>{classificationAr}</ArabicText>}
        </Fact>
        <Fact label="Governorate">
          {renderCategoryLink('governorate', getLabel('governorate', establishment.governorate))}
        </Fact>
        <Fact label="Address">{address && <ArabicText>{address}</ArabicText>}</Fact>
        <Fact label="Investor">{investor && <ArabicText>{investor}</ArabicText>}</Fact>
        <Fact label="Legibility">
          {renderCategoryLink('legibility', LEGIBILITY[legibility].shortLabel)}
        </Fact>
      </dl>

      <div className="room__footer">
        <button type="button" className="pill" onClick={() => onStep(-1)}>
          ← Previous
        </button>
        <span className="room__position">
          {position} of {total}
        </span>
        <button type="button" className="pill" onClick={() => onStep(1)}>
          Next door →
        </button>
      </div>
    </>
  );
}
