import type { HtmlTagDescriptor, Plugin } from 'vite';
import content from './src/data/ompreng.json' with { type: 'json' };

const { site, ui } = content;

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const meta = (key: 'name' | 'property', name: string, value: string): HtmlTagDescriptor => ({
  tag: 'meta',
  attrs: { [key]: name, content: value },
  injectTo: 'head',
});

/** Static first paint, replaced as soon as React mounts. */
const splash = `<div class="splash"><svg viewBox="0 0 160 112" aria-hidden="true">
<rect x="2" y="2" width="156" height="108" rx="20" fill="#b9c2ca"/>
<rect x="16" y="15" width="128" height="82" rx="12" fill="#eaf2f8"/></svg>
<p>${escape(ui.loading)}</p></div>`;

/** Writes title, SEO, Open Graph and the first paint from the content file. */
export default function htmlContent(): Plugin {
  const title = `${site.title}: ${site.tagline}`;
  // Link previews need absolute addresses, so set site.url once the domain is known.
  const image = `${site.url ? site.url.replace(/\/?$/, '/') : './'}og.jpg`;

  return {
    name: 'omprengku-html-content',
    transformIndexHtml: (html) => ({
      html: html.replace('<!--splash-->', splash),
      tags: [
        { tag: 'title', children: escape(title), injectTo: 'head' },
        meta('name', 'description', site.description),
        meta('property', 'og:type', 'website'),
        meta('property', 'og:locale', 'id_ID'),
        meta('property', 'og:title', title),
        meta('property', 'og:description', site.description),
        meta('property', 'og:image', image),
        ...(site.url ? [meta('property', 'og:url', site.url)] : []),
        meta('name', 'twitter:card', 'summary_large_image'),
      ],
    }),
  };
}
