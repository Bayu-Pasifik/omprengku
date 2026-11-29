import { content } from '../data/content';
import { getPhase, getProgress, useStore } from '../state/store';
import ExampleBadge from './ExampleBadge';
import './Summary.css';

export default function SummaryPlate() {
  const visible = useStore(
    () => getPhase() === 'summary' && getProgress() < content.timeline.closing[0] + 0.02,
  );
  if (!visible) return null;
  const { summary, parts, ui } = content;

  return (
    <section className="sheet" aria-labelledby="summary-title">
      <p className="sheet__eyebrow">
        {ui.summaryLabel} {!summary.verified && <ExampleBadge />}
      </p>
      <h2 id="summary-title">{summary.headline}</h2>
      <ul className="plate">
        {parts.map((part, index) => (
          <li
            key={part.id}
            className={`plate__item accent--${part.color}`}
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            {part.title}
          </li>
        ))}
      </ul>
      <ul className="sheet__points">
        {summary.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="sheet__small">{ui.disclaimer}</p>
    </section>
  );
}
