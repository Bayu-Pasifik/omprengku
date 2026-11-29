import { content, type Floater, type Part } from '../data/content';
import { within } from '../state/timeline';
import Swarm from './Swarm';

const AMBIENT: Floater[] = ['leaf', 'grain', 'sparkle'];

/** Fades a part's themed swarm in and out across its scroll range. */
const presenceOf = (part: Part) => () =>
  Math.min(1, Math.sin(Math.PI * within(part.range)) * 1.8);

export default function Floaters({ ambient, themed }: { ambient: number; themed: number }) {
  return (
    <>
      {AMBIENT.map((kind, index) => (
        <Swarm
          key={kind}
          kind={kind}
          seed={index}
          count={ambient}
          centre={[0, 2.6, -0.8]}
          spread={[12, 3.4, 6]}
        />
      ))}
      {content.parts.map((part) => {
        const [x, y, z] = part.camera.focus;
        return (
          <Swarm
            key={part.id}
            kind={part.theme.floater}
            count={themed}
            centre={[x, y + 0.9, z - 0.2]}
            spread={[3.6, 1.7, 2.2]}
            presence={presenceOf(part)}
          />
        );
      })}
    </>
  );
}
