import { useState } from 'react';
import { content } from '../data/content';
import { share } from './share';

const { site, ui } = content;
// A number that still contains "x" is the placeholder from the content file.
const HAS_CONTACT = /^\d{8,}$/.test(site.contact);
const CHAT_URL = `https://wa.me/${site.contact}?text=${encodeURIComponent(site.contactMessage)}`;

export default function CtaActions() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="actions">
      <button type="button" className="button" onClick={() => void share().then(setCopied)}>
        {copied ? ui.shared : ui.share}
      </button>
      {HAS_CONTACT ? (
        <a className="button button--soft" href={CHAT_URL} target="_blank" rel="noreferrer">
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
  );
}
