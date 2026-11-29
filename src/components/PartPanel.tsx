import { content } from '../data/content';
import { useStore } from '../state/store';
import { activePartIndex } from '../state/timeline';
import ExampleBadge from './ExampleBadge';
import FactValue from './FactValue';
import './PartPanel.css';

export default function PartPanel() {
  const index = useStore(activePartIndex);
  const part = content.parts[index];
  if (!part) return null;

  return (
    <article
      key={part.id}
      id="part-panel"
      className={`panel panel--${part.camera.side} accent--${part.color}`}
    >
      <p className="panel__role">{part.role}</p>
      <h2 className="panel__title">{part.title}</h2>
      <p className="panel__text">{part.text}</p>
      <dl className="panel__facts">
        {part.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>
              <FactValue value={fact.value} />
              {!part.verified && <ExampleBadge />}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
