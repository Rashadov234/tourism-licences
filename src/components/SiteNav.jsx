import { PAGES } from '../constants/pages';

const SOURCE_URL = 'https://elgherbal.org/en/dashboards/2';

/** The navy strip at the top of every page: the page links, then the data source. */
export default function SiteNav({ currentPath, onNavigate }) {
  // Plain links, so a new tab or a copied address still works; a normal click stays in the app.
  const handleClick = (event, path) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="top-strip">
      <div className="container top-strip__inner">
        <nav className="site-nav" aria-label="Pages">
          {Object.entries(PAGES).map(([path, { name }]) => (
            <a
              key={path}
              href={path}
              className="site-nav__link"
              aria-current={path === currentPath ? 'page' : undefined}
              onClick={(event) => handleClick(event, path)}
            >
              {name}
            </a>
          ))}
        </nav>
        <a href={SOURCE_URL}>Data: Gherbal Initiative</a>
      </div>
    </div>
  );
}
