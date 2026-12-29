import { useMemo, useRef, useState } from 'react';
import AboutData from './components/AboutData';
import FilterBar from './components/FilterBar';
import Hero from './components/Hero';
import InfoPanel from './components/InfoPanel';
import Registry from './components/Registry';
import RoomDialog from './components/RoomDialog';
import Stage from './components/Stage';
import ViewNav from './components/ViewNav';
import { getViewForDimension } from './constants/views';
import { useFilters } from './hooks/useFilters';
import { useNavigation } from './hooks/useNavigation';
import { ESTABLISHMENTS, sortEstablishments } from './utils/establishments';

const PAGE_SIZE = 12;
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

  const sortedEstablishments = useMemo(
    () => sortEstablishments(filters.litEstablishments, sortKey),
    [filters.litEstablishments, sortKey],
  );

  const scrollToViews = () => viewsRef.current.scrollIntoView();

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

  /** Opens a view with only the given filters switched on. */
  const openShortcut = ({ view, filters: shortcutFilters }) => {
    filters.replace(shortcutFilters);
    if (shortcutFilters.classification) setLiftFloor(shortcutFilters.classification[0]);
    setVisibleRows(PAGE_SIZE);
    goToView(view);
  };

  const showRoom = (nextRoom) => {
    if (navigation.view === 'grades') setLiftFloor(nextRoom.establishment.classification);
    setRoom(nextRoom);
  };

  const openRoom = (establishment, originElement) => {
    // "Next door" walks through the lit windows, or all of them from an unlit one.
    const isLit = filters.litIds.has(establishment.id);
    const neighbours = isLit ? sortedEstablishments : ESTABLISHMENTS;
    showRoom({ establishment, neighbours, originElement });
  };

  const goToNeighbour = (step) => {
    const { establishment, neighbours } = room;
    const { length } = neighbours;
    const nextIndex = (neighbours.indexOf(establishment) + step + length) % length;
    showRoom({ establishment: neighbours[nextIndex], neighbours, originElement: null });
  };

  const openCategoryFromRoom = (dimension, value) => {
    openShortcut({ view: getViewForDimension(dimension), filters: { [dimension]: [value] } });
    scrollToViews();
  };

  // Scenes and panels toggle filters through this object.
  const filterControls = { ...filters, toggle: toggleFilter };

  return (
    <>
      <Hero
        onOpenStory={(story) => {
          openShortcut(story);
          scrollToViews();
        }}
      />

      <main>
        <section className="container" ref={viewsRef} aria-label="The 137 windows">
          <ViewNav currentView={navigation.view} onSelect={goToView} />
          <FilterBar filters={filterControls} />
          <div className="stage-layout">
            <Stage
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
