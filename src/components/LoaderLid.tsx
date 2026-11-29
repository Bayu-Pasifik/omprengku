const RADIUS = 110;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Stainless lid with a progress ring; the steam thickens as loading completes. */
export default function LoaderLid({ percent }: { percent: number }) {
  return (
    <div className="loader__art" aria-hidden="true">
      <div className="loader__steam" style={{ opacity: 0.25 + (percent / 100) * 0.75 }}>
        <span />
        <span />
        <span />
      </div>
      <svg className="loader__ring" viewBox="0 0 240 240">
        <circle className="loader__track" cx="120" cy="120" r={RADIUS} />
        <circle
          className="loader__fill"
          cx="120"
          cy="120"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - percent / 100)}
        />
      </svg>
      <svg className="loader__lid" viewBox="0 0 160 112">
        <rect className="loader__rim" x="2" y="2" width="156" height="108" rx="20" />
        <rect className="loader__panel" x="16" y="15" width="128" height="82" rx="12" />
        <rect className="loader__inset" x="30" y="29" width="100" height="54" rx="8" />
      </svg>
    </div>
  );
}
