import { useEffect, useMemo, useRef, useState } from 'react';
import AboutData from './components/AboutData';
import FilterBar from './components/FilterBar';
import Hero from './components/Hero';
import Registry from './components/Registry';
import RoomDialog from './components/RoomDialog';
import Stage from './components/Stage';
import { getViewForDimension, VIEW_KEYS, VIEWS } from './constants/views';
import { useFilters } from './hooks/useFilters';
import { ESTABLISHMENTS, sortEstablishments } from './utils/establishments';

const PAGE_SIZE = 12;
const SHOW_MORE_STEP = 24;

/** Views shown side by side, sharing one row on wide screens. */
const PAIRED_VIEWS = ['grades', 'types'];

/** One view in a section of its own: heading, colour key and filters, then the stage. */
function ViewSection({ view, sectionRef, filters, liftFloor, onOpenRoom, isPaired = false }) {
  return (
    <section
      id={view}
      ref={sectionRef}
      className={isPaired ? 'view-section' : 'container view-section'}
      aria-label={VIEWS[view].title}
    >
      <header className="view-section__header">
        <h2 className="section-title">{VIEWS[view].title}</h2>
        <p className="view-section__description">{VIEWS[view].description}</p>
      </header>
      <FilterBar filters={filters} />
      <Stage view={view} filters={filters} liftFloor={liftFloor} onOpenRoom={onOpenRoom} />
    </section>
  );
}

export default function App() {
  const filters = useFilters();
  const [sortKey, setSortKey] = useState('oldest');
  const [visibleRows, setVisibleRows] = useState(PAGE_SIZE);
  const [liftFloor, setLiftFloor] = useState('3-star');
  // The open room: { establishment, neighbours, originElement, scope }, or null.
  const [room, setRoom] = useState(null);
  // One ref per section, keyed by view.
  const sectionRefs = useRef({});

  const sortedEstablishments = useMemo(
    () => sortEstablishments(filters.litEstablishments, sortKey),
    [filters.litEstablishments, sortKey],
  );

  const scrollToView = (view) => sectionRefs.current[view]?.scrollIntoView();

  // The sections are drawn after the page loads, so a link such as #map needs a hand.
  useEffect(() => {
    const view = window.location.hash.slice(1);
    if (Object.hasOwn(VIEWS, view)) sectionRefs.current[view].scrollIntoView();
  }, []);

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

  /** Switches on only the given filters and scrolls to the view's section. */
  const openShortcut = ({ view, filters: shortcutFilters }) => {
    filters.replace(shortcutFilters);
    if (shortcutFilters.classification) setLiftFloor(shortcutFilters.classification[0]);
    setVisibleRows(PAGE_SIZE);
    scrollToView(view);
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
    showRoom({ establishment: neighbours[nextIndex], neighbours, originElement: null, scope });
  };

  const openCategoryFromRoom = (dimension, value) => {
    openShortcut({ view: getViewForDimension(dimension), filters: { [dimension]: [value] } });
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

  return (
    <>
      <Hero onOpenStory={openShortcut} />

      <main>
        {VIEW_KEYS.filter((view) => !PAIRED_VIEWS.includes(view)).map((view) => renderSection(view))}
        <div className="container view-pair">
          {PAIRED_VIEWS.map((view) => renderSection(view, { isPaired: true }))}
        </div>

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
