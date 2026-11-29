import { content } from '../data/content';
import CtaActions from './CtaActions';
import ExampleBadge from './ExampleBadge';
import './Fallback2D.css';

/** Sequential 2D version for devices without WebGL2 or when the model cannot load. */
export default function Fallback2D() {
  const { site, ui, parts, summary } = content;

  return (
    <main className="flat">
      <header className="flat__hero">
        <h1>{site.title}</h1>
        <p>{site.tagline}</p>
        <p className="flat__note">{ui.fallbackNote}</p>
      </header>
      {parts.map((part) => (
        <section key={part.id} className={`flat__card accent--${part.color}`}>
          <span className="flat__dot" aria-hidden="true" />
          <p className="flat__role">{part.role}</p>
          <h2>{part.title}</h2>
          <p>{part.text}</p>
          {part.facts.map((fact) => (
            <p key={fact.label} className="flat__fact">
              {fact.label}: <strong>{fact.value}</strong>
              {!part.verified && <ExampleBadge />}
            </p>
          ))}
          <p className="flat__trivia">{part.interlude}</p>
        </section>
      ))}
      <section className="flat__card accent--leaf">
        <h2>{summary.headline}</h2>
        {!summary.verified && <ExampleBadge />}
        <ul>
          {summary.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
      <section className="flat__card accent--sun">
        <h2>{ui.ctaTitle}</h2>
        <p>{ui.ctaText}</p>
        <CtaActions />
        <p className="flat__trivia">{ui.disclaimer}</p>
      </section>
    </main>
  );
}
