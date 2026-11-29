import { content } from '../data/content';

/** Text alternative for the 3D journey, available to screen readers at any scroll position. */
export default function PartsText() {
  const { site, ui, parts, summary } = content;

  return (
    <div className="sr-only">
      <h1>
        {site.title}. {site.tagline}
      </h1>
      <ul>
        {parts.map((part) => (
          <li key={part.id}>
            {part.title}, {part.role}. {part.text}{' '}
            {part.facts.map((fact) => `${fact.label}: ${fact.value}. `)}
            {!part.verified && ui.exampleNote}
          </li>
        ))}
      </ul>
      <p>
        {summary.headline}. {summary.points.join(' ')} {ui.disclaimer}
      </p>
    </div>
  );
}
