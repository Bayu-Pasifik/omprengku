import { content } from '../data/content';

/** Marks numbers that a nutritionist has not verified yet. */
export default function ExampleBadge() {
  return (
    <span className="badge" title={content.ui.exampleNote}>
      {content.ui.exampleBadge}
      <span className="sr-only">. {content.ui.exampleNote}</span>
    </span>
  );
}
