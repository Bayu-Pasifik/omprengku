import { content } from '../data/content';
import { useStore } from '../state/store';
import { activePartIndex, within } from '../state/timeline';
import './Interlude.css';

const FROM = 0.72;

/** A short fact shown while one food settles back and the next comes into view. */
export default function Interlude() {
  const index = useStore(() => {
    const active = activePartIndex();
    return active >= 0 && within(content.parts[active].range) > FROM ? active : -1;
  });
  const part = content.parts[index];
  if (!part) return null;

  return (
    <p key={part.id} className={`interlude interlude--${part.camera.side} accent--${part.color}`}>
      {part.interlude}
    </p>
  );
}
