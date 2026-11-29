import { content } from '../data/content';
import { useOpenGesture } from '../hooks/useOpenGesture';
import { openTray } from '../state/openTray';
import { getPhase, useStore } from '../state/store';
import './ScrollHint.css';

export default function ScrollHint() {
  const ready = useStore(getPhase) === 'ready';
  useOpenGesture(ready);

  if (!ready) return null;

  return (
    <div className="hint">
      <p className="hint__title" aria-hidden="true">{content.site.title}</p>
      <p className="hint__tagline">{content.site.tagline}</p>
      <div className="hint__bottom">
        <p className="hint__text">{content.ui.scrollHint}</p>
        <span className="hint__mouse" aria-hidden="true" />
        <button type="button" className="button" onClick={openTray}>
          {content.ui.openButton}
        </button>
      </div>
    </div>
  );
}
