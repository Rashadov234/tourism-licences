import { useMemo, useRef, useState } from 'react';
import AboutData from './components/AboutData';
import FilterBar from './components/FilterBar';
import Hero from './components/Hero';
import InfoPanel from './components/InfoPanel';
import Registry from './components/Registry';
import RoomDialog from './components/RoomDialog';
import Stage from './components/Stage';
import ViewNav from './components/ViewNav';
import { getViewForDimension, SECTION_VIEW_KEYS, VIEWS } from './constants/views';
import { useFilters } from './hooks/useFilters';
import { useNavigation } from './hooks/useNavigation';
import { ESTABLISHMENTS, sortEstablishments } from './utils/establishments';

const PAGE_SIZE = 12;
const MAIN_SCOPE = 'views';

/** A view that stays put in its own section: the same stage and panel, without tabs. */
function ViewSection({ view, sectionRef, filters, liftFloor, onOpenRoom, onOpenShortcut }) {
  return (
    <section
      id={view}
      ref={sectionRef}
      className="container view-section"
      aria-label={VIEWS[view].title}
    >
      <FilterBar filters={filters} />
      <div className="stage-layout">
        <Stage
          scope={view}
          navigation={{ view, id: 0 }}
          filters={filters}
          liftFloor={liftFloor}
          onOpenRoom={onOpenRoom}
        />
        <InfoPanel view={view} filters={filters} onOpenShortcut={onOpenShortcut} />
      </div>
    </section>
  );
}
const SHOW_MORE_STEP = 24;

export default function App() {
  const { navigation, goToView } = useNavigation();
  const filters = useFilters();
  const [sortKey, setSortKey] = useState('oldest');
  const [visibleRows, setVisibleRows] = useState(PAGE_SIZE);
  const [liftFloor, setLiftFloor] = useState('3-star');
  // The open room: { establishment, neighbours, originElement }, or null.
  const [room, setRoom] = useState(null);
  const viewsRef = useRef(null);
  const mapRef = useRef(null);
  const gradesRef = useRef(null);
  const sectionRefs = { map: mapRef, grades: gradesRef };

  const sortedEstablishments = useMemo(
    () => sortEstablishments(filters.litEstablishments, sortKey),
    [filters.litEstablishments, sortKey],
  );

  const isSectionView = (view) => SECTION_VIEW_KEYS.includes(view);
  const scrollToView = (view) =>
    (isSectionView(view) ? sectionRefs[view] : viewsRef).current.scrollIntoView();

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

  /**
   * Opens a view with only the given filters switched on. A view with a section
   * of its own is always scrolled to; a tab only when `scroll` is set.
   */
  const openShortcut = ({ view, filters: shortcutFilters }, { scroll = false } = {}) => {
    filters.replace(shortcutFilters);
    if (shortcutFilters.classification) setLiftFloor(shortcutFilters.classification[0]);
    setVisibleRows(PAGE_SIZE);
    if (isSectionView(view)) {
      scrollToView(view);
      return;
    }
    goToView(view);
    if (scroll) scrollToView(view);
  };

  const showRoom = (nextRoom) => {
    if (nextRoom.scope === 'grades') setLiftFloor(nextRoom.establishment.classification);
    setRoom(nextRoom);
  };

  // `scope` is the stage the window belongs to; the registry passes none.
  const openRoom = (establishment, originElement, scope = MAIN_SCOPE) => {
    // "Next door" walks through the lit windows, or all of them from an unlit one.
    const isLit = filters.litIds.has(establishment.id);
    const neighbours = isLit ? sortedEstablishments : ESTABLISHMENTS;
    showRoom({ establishment, neighbours, originElement, scope });
  };

  const goToNeighbour = (step) => {
    const { establishment, neighbours, scope } = room;
    const { length } = neighbours;
    const nextIndex = (neighbours.indexOf(establishment) + step + length) % length;
    showRoom({ establishment: neighbours[nextIndex], neighbours, originElement: null, scope });
  };

  const openCategoryFromRoom = (dimension, value) => {
    openShortcut(
      { view: getViewForDimension(dimension), filters: { [dimension]: [value] } },
      { scroll: true },
    );
  };

  // Scenes and panels toggle filters through this object.
  const filterControls = { ...filters, toggle: toggleFilter };

  return (
    <>
      <Hero
        onOpenStory={(story) => openShortcut(story, { scroll: true })}
      />

      <main>
        <section className="container" ref={viewsRef} aria-label="The 137 windows">
          <ViewNav currentView={navigation.view} onSelect={goToView} />
          <FilterBar filters={filterControls} />
          <div className="stage-layout">
            <Stage
              scope={MAIN_SCOPE}
              navigation={navigation}
              filters={filterControls}
              liftFloor={liftFloor}
              onOpenRoom={openRoom}
            />
            <InfoPanel
              view={navigation.view}
              filters={filterControls}
              onOpenShortcut={openShortcut}
            />
          </div>
        </section>

        {SECTION_VIEW_KEYS.map((view) => (
          <ViewSection
            key={view}
            view={view}
            sectionRef={sectionRefs[view]}
            filters={filterControls}
            liftFloor={liftFloor}
            onOpenRoom={openRoom}
            onOpenShortcut={openShortcut}
          />
        ))}

        <Registry
          establishments={sortedEstablishments}
          visibleRows={visibleRows}
          searchText={filters.searchText}
          sortKey={sortKey}
          onSearch={search}
          onSort={setSortKey}
          onShowMore={() => setVisibleRows((count) => count + SHOW_MORE_STEP)}
          onOpenRoom={openRoom}
        />
        <AboutData />
      </main>

      <RoomDialog
        room={room}
        onStep={goToNeighbour}
        onOpenCategory={openCategoryFromRoom}
        onClose={() => setRoom(null)}
      />
    </>
  );
}
