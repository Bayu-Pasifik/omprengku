import { content } from '../data/content';
import { jumpToProgress } from '../hooks/useScrollTimeline';
import { getPhase, getProgress, useStore } from '../state/store';
import CtaActions from './CtaActions';
import './Summary.css';

const { ui, timeline, parts } = content;

export default function CTA() {
  const visible = useStore(
    () => getPhase() === 'summary' && getProgress() >= timeline.closing[0] + 0.02,
  );
  if (!visible) return null;

  return (
    <section className="sheet" aria-labelledby="cta-title">
      <h2 id="cta-title">{ui.ctaTitle}</h2>
      <p>{ui.ctaText}</p>
      <CtaActions />
      <button
        type="button"
        className="sheet__replay"
        onClick={() => jumpToProgress(parts[0].range[0] - 0.08)}
      >
        {ui.replay}
      </button>
      <p className="sheet__small">{ui.disclaimer}</p>
    </section>
  );
}
