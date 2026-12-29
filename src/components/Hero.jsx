import { STORIES } from '../constants/shortcuts';

const SOURCE_URL = 'https://elgherbal.org/en/dashboards/2';

export default function Hero({ onOpenStory }) {
  return (
    <>
      <div className="top-strip">
        <div className="container top-strip__inner">
          <a href={SOURCE_URL}>Data: Gherbal Initiative</a>
        </div>
      </div>

      <header className="hero">
        <div className="container hero__inner">
          <div>
            <h1 className="hero__title">137 tourism licences. Half are in Mount Lebanon</h1>
            <p className="hero__intro">
              Every window below is one establishment in the Ministry of Tourism’s registry, 2000 to
              2019. Each section below arranges them another way. Click a window and its door opens.
            </p>
          </div>

          <div className="hero__stories">
            {STORIES.map((story) => (
              <button
                key={story.title}
                type="button"
                className="story-card"
                style={{ '--card-color': story.color }}
                onClick={() => onOpenStory(story)}
              >
                <b className="story-card__title">{story.title}</b>
                <span className="story-card__caption">{story.caption}</span>
                <span className="story-card__action">Show me</span>
              </button>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
