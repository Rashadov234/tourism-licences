const ICONS = {
  all: <path d="M4 21V4h16v17M2 21h20M9 8h1M14 8h1M9 12h1M14 12h1M10 21v-4h4v4" />,
  map: (
    <>
      <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  years: <path d="M3 21h18M5 21v-7h3v7M11 21V5h3v16M17 21V10h3v11" />,
  grades: (
    <path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z" />
  ),
  types: <path d="M3 20h18M4 20V7h7v13M14 20v-7h6v7M13 13l4-4 4 4" />,
  scan: <path d="M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h4" />,
};

export default function ViewIcon({ view }) {
  return (
    <svg className="view-nav__icon" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[view]}
    </svg>
  );
}
