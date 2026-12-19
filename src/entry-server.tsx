import { renderToStaticMarkup } from 'react-dom/server';
import Page from './site/Page';
import { fetchPosts } from './site/blog';
import { credentials, isTodo, profile, seo, socials, SITE_URL } from './data/content';

// Build-time (and dev-time) renderer for the home page. index.html has two
// placeholders, <!--app-head--> and <!--app-html-->, that this fills in.

export { fetchPosts };

const attr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function metaTags() {
  const image = new URL(seo.image, SITE_URL).href;
  const [first, ...rest] = profile.name.split(' ');
  const tags: [string, string, string][] = [
    ['name', 'description', seo.description],
    ['property', 'og:type', 'profile'],
    ['property', 'og:site_name', profile.name],
    ['property', 'og:title', seo.title],
    ['property', 'og:description', seo.description],
    ['property', 'og:url', SITE_URL],
    ['property', 'og:image', image],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', seo.imageAlt],
    ['property', 'profile:first_name', first],
    ['property', 'profile:last_name', rest.join(' ')],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:site', seo.twitter],
    ['name', 'twitter:title', seo.title],
    ['name', 'twitter:description', seo.description],
    ['name', 'twitter:image', image],
    ['name', 'twitter:image:alt', seo.imageAlt],
  ];
  return [
    `<title>${attr(seo.title)}</title>`,
    `<link rel="canonical" href="${attr(SITE_URL)}" />`,
    ...tags.map(([k, n, v]) => `<meta ${k}="${n}" content="${attr(v)}" />`),
  ].join('\n    ');
}

const escapeJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

function personJsonLd() {
  const person: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: SITE_URL,
    image: new URL(seo.image, SITE_URL).href,
    email: `mailto:${profile.email}`,
    description: profile.summary,
    address: { '@type': 'PostalAddress', addressLocality: 'Surabaya', addressRegion: 'East Java', addressCountry: 'ID' },
    sameAs: socials.filter((s) => /^https?:/.test(s.href)).map((s) => s.href),
    hasCredential: credentials
      .flatMap((c) => c.links ?? (c.href ? [{ href: c.href, label: c.title }] : []))
      .filter((c) => !c.href.includes('/users/'))
      .map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c.label, url: c.href })),
  };
  if (!isTodo(profile.headline)) person.jobTitle = profile.headline;
  return `<script type="application/ld+json">${escapeJson(person)}</script>`;
}

export async function render(posts?: Awaited<ReturnType<typeof fetchPosts>>) {
  const list = posts ?? await fetchPosts();
  return {
    head: `${metaTags()}\n    ${personJsonLd()}`,
    html: renderToStaticMarkup(<Page posts={list} />),
  };
}
