import { content } from '../data/content';
import LoaderLid from './LoaderLid';
import './Loader.css';

/** First paint of the loader, shown while the 3D code itself is still downloading. */
export default function Splash() {
  return (
    <div className="loader" role="status">
      <LoaderLid percent={0} />
      <p className="loader__text">{content.ui.loading}</p>
      <p className="loader__percent">0%</p>
    </div>
  );
}
