import { content } from '../data/content';

/** Uses the native share sheet when present, otherwise copies the link. True means copied. */
export async function share() {
  const { title, tagline: text } = content.site;
  const url = window.location.href;
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      return false;
    }
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    // Dismissing the share sheet or a blocked clipboard needs no message.
    return false;
  }
}
