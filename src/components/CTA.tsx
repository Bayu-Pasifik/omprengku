import { useState } from 'react';
import { content } from '../data/content';
import { jumpToProgress } from '../hooks/useScrollTimeline';
import { getPhase, getProgress, useStore } from '../state/store';
import { share } from './share';
import './Summary.css';

const { site, ui, timeline, parts } = content;

export default function CTA() {
  const visible = useStore(
    () => getPhase() === 'summary' && getProgress() >= timeline.closing[0] + 0.02,
  );
  const [copied, setCopied] = useState(false);
  if (!visible) return null;
  // A number that still contains "x" is the placeholder from the content file.
  const hasContact = /^\d{8,}$/.test(site.contact);
  const chat = `https://wa.me/${site.contact}?text=${encodeURIComponent(site.contactMessage)}`;

  return (
    <section className="sheet" aria-labelledby="cta-title">
      <h2 id="cta-title">{ui.ctaTitle}</h2>
      <p>{ui.ctaText}</p>
      <div className="actions">
        <button type="button" className="button" onClick={() => void share().then(setCopied)}>
          {copied ? ui.shared : ui.share}
        </button>
        {hasContact ? (
          <a className="button button--soft" href={chat} target="_blank" rel="noreferrer">
            {ui.askProgram}
          </a>
        ) : (
          <button type="button" className="button" disabled>
            {ui.contactPending}
          </button>
        )}
        {site.programUrl && (
          <a className="button button--soft" href={site.programUrl} target="_blank" rel="noreferrer">
            {ui.programLink}
          </a>
        )}
      </div>
      <button type="button" className="sheet__replay" onClick={() => jumpToProgress(parts[0].range[0] - 0.08)}>
        {ui.replay}
      </button>
      <p className="sheet__small">{ui.disclaimer}</p>
    </section>
  );
}
