import { PAGES } from '../constants/pages';
import { followLink } from '../hooks/useRoute';

const SUBPAGES = Object.entries(PAGES).filter(([, page]) => page.card);

/** The overview's banner: the headline, then one card per subpage. */
export default function Hero({ onNavigate }) {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <div>
          <h1 className="hero__title">137 tourism licences. Half are in Mount Lebanon</h1>
          <p className="hero__intro">
            Every window below is one establishment in the Ministry of Tourism’s registry, 2000 to
            2019. Each section below arranges them another way. Click a window to see its details.
          </p>
        </div>

        <nav className="hero__pages" aria-label="More pages">
          {SUBPAGES.map(([path, { title, card }]) => (
            <a
              key={path}
              href={path}
              className="page-card"
              style={{ '--card-color': card.color }}
              onClick={(event) => followLink(event, onNavigate, path)}
            >
              <b className="page-card__title">{title}</b>
              <span className="page-card__caption">{card.caption}</span>
              <span className="page-card__action">{card.action}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
