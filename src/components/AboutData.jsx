const NOTES = [
  {
    title: 'Where it comes from',
    text: 'The Ministry of Tourism handed over a scanned paper registry in reply to Gherbal’s information request #445.',
  },
  {
    title: 'How it was typed up',
    text: 'By hand, row by row. Most pages are typed tables; some from 2019 are handwritten forms, so each row has a legibility grade.',
  },
  {
    title: 'Governorates are approximate',
    text: 'They were worked out from the town and street on file. 14 establishments could not be placed.',
  },
  {
    title: 'Not an official publication',
    text: 'Check medium and low legibility rows against the original file before using them officially.',
  },
];

export default function AboutData() {
  return (
    <section className="container about">
      <h2 className="section-title">Before you quote a number</h2>
      <div className="about__notes">
        {NOTES.map(({ title, text }) => (
          <article key={title} className="about__note">
            <h3 className="about__note-title">{title}</h3>
            <p className="about__note-text">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
