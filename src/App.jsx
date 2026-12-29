import { useEffect, useMemo, useRef, useState } from 'react';
import FilterBar from './components/FilterBar';
import Hero from './components/Hero';
import Registry from './components/Registry';
import RoomDialog from './components/RoomDialog';
import Stage from './components/Stage';
import TopStrip from './components/TopStrip';
import { getPageForView, HOME_PATH, PAGES } from './constants/pages';
import { getViewForDimension, VIEWS } from './constants/views';
import { useFilters } from './hooks/useFilters';
import { buildUrl, followLink, useRoute } from './hooks/useRoute';
import { LANGUAGES, LangContext, pick, useI18n } from './i18n';
import { ESTABLISHMENTS, sortEstablishments } from './utils/establishments';

const PAGE_SIZE = 12;
const SHOW_MORE_STEP = 24;

/** Views shown side by side, sharing one row on wide screens. */
const PAIRED_VIEWS = ['grades', 'types'];

/** One view in a section of its own: heading, colour key and filters, then the stage. */
function ViewSection({ view, sectionRef, filters, liftFloor, onOpenRoom, isPaired = false }) {
  const { lang } = useI18n();
  const title = pick(VIEWS[view].title, lang);

  return (
    <section
      id={view}
      ref={sectionRef}
      className={isPaired ? 'view-section' : 'container view-section'}
      aria-label={title}
    >
      <header className="view-section__header">
        <h2 className="section-title">{title}</h2>
        <p className="view-section__description">{pick(VIEWS[view].description, lang)}</p>
      </header>
      <FilterBar filters={filters} />
      <Stage view={view} filters={filters} liftFloor={liftFloor} onOpenRoom={onOpenRoom} />
    </section>
  );
}

/** "Back to the overview", at the top of each subpage. */
function BackLink({ lang, onClick }) {
  const { t } = useI18n();
  return (
    <a
      href={buildUrl(lang, HOME_PATH)}
      className="back-link"
      onClick={(event) => followLink(event, onClick)}
    >
      {t('backToOverview')}
    </a>
  );
}

export default function App() {
  const { route, navigate, switchLang } = useRoute();
  const { lang } = route;
  const filters = useFilters();
  const [sortKey, setSortKey] = useState('oldest');
  const [visibleRows, setVisibleRows] = useState(PAGE_SIZE);
  const [liftFloor, setLiftFloor] = useState('3-star');
  // The open room: { establishment, neighbours, originElement, scope }, or null.
  const [room, setRoom] = useState(null);
  // One ref per section, keyed by view.
  const sectionRefs = useRef({});

  const sortedEstablishments = useMemo(
    () => sortEstablishments(filters.litEstablishments, sortKey, lang),
    [filters.litEstablishments, sortKey, lang],
  );

  // On every navigation: go to the section named by the hash, or to the top of the page.
  // The sections are drawn by React, so the browser cannot find them by itself.
  useEffect(() => {
    const section = sectionRefs.current[route.hash];
    if (section) section.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
    // Only a navigation moves the page; switching language keeps the reader where they are.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.id]);

  useEffect(() => {
    const title = pick(PAGES[route.path].title, lang);
    const siteTitle = pick(PAGES[HOME_PATH].title, lang);
    document.title = route.path === HOME_PATH ? title : `${title} · ${siteTitle}`;
    document.documentElement.lang = lang;
    document.documentElement.dir = LANGUAGES[lang].dir;
  }, [route.path, lang]);

  const toggleFilter = (dimension, value) => {
    const isSwitchingOn = !filters.isSelected(dimension, value);
    if (dimension === 'classification' && isSwitchingOn) setLiftFloor(value);
    filters.toggle(dimension, value);
    setVisibleRows(PAGE_SIZE);
  };

  const search = (text) => {
    filters.setSearchText(text);
    setVisibleRows(PAGE_SIZE);
  };

  /** Switches on only the given filters and goes to the view's section, on its page. */
  const openShortcut = ({ view, filters: shortcutFilters }) => {
    filters.replace(shortcutFilters);
    if (shortcutFilters.classification) setLiftFloor(shortcutFilters.classification[0]);
    setVisibleRows(PAGE_SIZE);
    navigate(getPageForView(view), view);
  };

  const showRoom = (nextRoom) => {
    if (nextRoom.scope === 'grades') setLiftFloor(nextRoom.establishment.classification);
    setRoom(nextRoom);
  };

  // `scope` is the view whose stage holds the window; the registry passes none.
  const openRoom = (establishment, originElement, scope = null) => {
    // "Next" walks through the lit windows, or all of them from an unlit one.
    const isLit = filters.litIds.has(establishment.id);
    const neighbours = isLit ? sortedEstablishments : ESTABLISHMENTS;
    showRoom({ establishment, neighbours, originElement, scope });
  };

  const goToNeighbour = (step) => {
    const { establishment, neighbours, scope } = room;
    const { length } = neighbours;
    const nextIndex = (neighbours.indexOf(establishment) + step + length) % length;
    showRoom({
      establishment: neighbours[nextIndex],
      neighbours,
      originElement: null,
      scope,
    });
  };

  const openCategoryFromRoom = (dimension, value) => {
    openShortcut({
      view: getViewForDimension(dimension),
      filters: { [dimension]: [value] },
    });
  };

  // Scene labels and filter chips toggle filters through this object.
  const filterControls = { ...filters, toggle: toggleFilter };

  const renderSection = (view, { isPaired = false } = {}) => (
    <ViewSection
      key={view}
      view={view}
      sectionRef={(element) => {
        sectionRefs.current[view] = element;
      }}
      filters={filterControls}
      liftFloor={liftFloor}
      onOpenRoom={openRoom}
      isPaired={isPaired}
    />
  );

  const backLink = <BackLink lang={lang} onClick={() => navigate(HOME_PATH)} />;

  const renderPage = () => {
    if (route.path === '/years') {
      return (
        <>
          <div className="container">{backLink}</div>
          {renderSection('years')}
        </>
      );
    }

    if (route.path === '/registry') {
      return (
        <Registry
          establishments={sortedEstablishments}
          visibleRows={visibleRows}
          searchText={filters.searchText}
          sortKey={sortKey}
          onSearch={search}
          onSort={setSortKey}
          onShowMore={() => setVisibleRows((count) => count + SHOW_MORE_STEP)}
          onOpenRoom={openRoom}
          onShowAll={() => {
            filters.replace();
            setVisibleRows(PAGE_SIZE);
          }}
          backLink={backLink}
        />
      );
    }

    return (
      <>
        <Hero onNavigate={navigate} />
        {renderSection('map')}
        <div className="container view-pair">
          {PAIRED_VIEWS.map((view) => renderSection(view, { isPaired: true }))}
        </div>
      </>
    );
  };

  return (
    <LangContext.Provider value={lang}>
      <TopStrip route={route} onSwitchLang={switchLang} />
      <main>{renderPage()}</main>

      <RoomDialog
        room={room}
        onStep={goToNeighbour}
        onOpenCategory={openCategoryFromRoom}
        onClose={() => setRoom(null)}
      />
    </LangContext.Provider>
  );
}
