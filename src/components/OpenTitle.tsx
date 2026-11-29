import { content } from '../data/content';
import { getPhase, getProgress, useStore } from '../state/store';
import './OpenTitle.css';

const FIRST_PART_START = content.parts[0].range[0];

export default function OpenTitle() {
  const visible = useStore(
    () => getPhase() === 'exploring' && getProgress() < FIRST_PART_START - 0.04,
  );

  return (
    <div className={visible ? 'open-title is-visible' : 'open-title'} aria-hidden={!visible}>
      <h2>{content.ui.openTitle}</h2>
      <p>{content.ui.openLead}</p>
    </div>
  );
}
