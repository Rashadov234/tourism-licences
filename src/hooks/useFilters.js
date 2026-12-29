import { useMemo, useState } from 'react';
import { ESTABLISHMENTS, normalizeText } from '../utils/establishments';

const NO_SELECTION = { governorate: [], year: [], classification: [], typeGroup: [], legibility: [] };

/**
 * Holds the selected filter values and the search text.
 *
 * Values inside one dimension widen the result (Beirut OR Bekaa);
 * different dimensions narrow it (Beirut AND 5 stars).
 */
export function useFilters() {
  const [selection, setSelection] = useState(NO_SELECTION);
  const [searchText, setSearchText] = useState('');

  return useMemo(() => {
    const query = normalizeText(searchText.trim());

    const matches = (establishment, ignoredDimension) => {
      const matchesSelection = Object.entries(selection).every(
        ([dimension, values]) =>
          dimension === ignoredDimension ||
          values.length === 0 ||
          values.includes(establishment[dimension]),
      );
      return matchesSelection && establishment.searchText.includes(query);
    };

    const litEstablishments = ESTABLISHMENTS.filter((establishment) => matches(establishment));

    return {
      selection,
      searchText,
      setSearchText,
      litEstablishments,
      litIds: new Set(litEstablishments.map(({ id }) => id)),
      hasActiveFilters: query !== '' || Object.values(selection).some(({ length }) => length > 0),

      isSelected: (dimension, value) => selection[dimension].includes(value),

      /** How many would be lit for this value, given the filters on the other dimensions. */
      countFor: (dimension, value) =>
        ESTABLISHMENTS.filter(
          (establishment) =>
            establishment[dimension] === value && matches(establishment, dimension),
        ).length,

      toggle: (dimension, value) =>
        setSelection((current) => {
          const values = current[dimension];
          const nextValues = values.includes(value)
            ? values.filter((item) => item !== value)
            : [...values, value];
          return { ...current, [dimension]: nextValues };
        }),

      /** Clears everything, then switches on only the given filters. */
      replace: (filters = {}) => {
        setSelection({ ...NO_SELECTION, ...filters });
        setSearchText('');
      },
    };
  }, [selection, searchText]);
}
