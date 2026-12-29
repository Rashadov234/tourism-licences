import { TAB_VIEW_KEYS, VIEWS } from '../constants/views';
import ViewIcon from './ViewIcon';

export default function ViewNav({ currentView, onSelect }) {
  return (
    <nav className="view-nav" aria-label="Views">
      {TAB_VIEW_KEYS.map((view) => (
        <button
          key={view}
          type="button"
          className="view-nav__button"
          aria-pressed={view === currentView}
          onClick={() => onSelect(view)}
        >
          <span className="view-nav__name">{VIEWS[view].name}</span>
          <ViewIcon view={view} />
        </button>
      ))}
    </nav>
  );
}
