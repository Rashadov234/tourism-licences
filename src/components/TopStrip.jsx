const SOURCE_URL = 'https://elgherbal.org/en/dashboards/2';

/** The navy strip at the top of every page, with the data source. */
export default function TopStrip() {
  return (
    <div className="top-strip">
      <div className="container top-strip__inner">
        <a href={SOURCE_URL}>Data: Gherbal Initiative</a>
      </div>
    </div>
  );
}
