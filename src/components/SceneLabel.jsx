import { useI18n } from '../i18n';

/**
 * A clickable label inside a scene: the name of a category and how many of its
 * windows are lit. Clicking it filters by that category.
 *
 * `align` says which part of the label sits at `x`.
 */
export default function SceneLabel({
  dimension,
  value,
  x,
  y,
  align = 'left',
  filters,
  children,
}) {
  const { dir } = useI18n();
  const isSelected = filters.isSelected(dimension, value);
  const selectedClass = isSelected ? 'scene-label--selected' : '';

  return (
    <button
      type="button"
      className={`scene-label scene-label--${align} ${selectedClass}`}
      style={{ left: x, top: y }}
      dir={dir}
      aria-pressed={isSelected}
      onClick={() => filters.toggle(dimension, value)}
    >
      {children} <b className="scene-label__count">{filters.countFor(dimension, value)}</b>
    </button>
  );
}
