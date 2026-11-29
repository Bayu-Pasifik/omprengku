import { content } from '../data/content';
import { jumpToProgress } from '../hooks/useScrollTimeline';
import { getPhase, useStore } from '../state/store';
import { activePartIndex } from '../state/timeline';
import './ProgressRail.css';

/** Middle of the dissect moment, where the food is fully lifted. */
const FOCUS_POINT = 0.5;

export default function ProgressRail() {
  const phase = useStore(getPhase);
  const active = useStore(activePartIndex);
  const inSummary = phase === 'summary';
  if (phase !== 'exploring' && !inSummary) return null;

  const stops = [
    ...content.parts.map((part) => ({
      id: part.id,
      label: part.title,
      color: part.color as string,
      at: part.range[0] + (part.range[1] - part.range[0]) * FOCUS_POINT,
    })),
    {
      id: 'summary',
      label: content.ui.summaryLabel,
      color: 'leaf',
      at: content.timeline.summary[0] + 0.05,
    },
  ];

  return (
    <nav className="rail" aria-label={content.ui.railLabel}>
      {stops.map((stop, index) => {
        const current = stop.id === 'summary' ? inSummary : index === active;
        return (
          <button
            key={stop.id}
            type="button"
            className={`rail__stop accent--${stop.color}`}
            aria-current={current ? 'step' : undefined}
            onClick={() => jumpToProgress(stop.at)}
          >
            <span className="rail__label">{stop.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
