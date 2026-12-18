import { BLOG } from '../data/content';

// Latest posts from the WordPress blog, fetched at build time (and on each dev
// request) so the titles are in the prerendered HTML. No browser fetch.
export interface Post { date: string; link: string; title: string; excerpt: string }

interface WpPost {
  date: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
}

const FEED = `${BLOG}/wp-json/wp/v2/posts?per_page=3&_fields=date,link,title,excerpt`;

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…',
  rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '–', mdash: '—',
};

// WordPress returns HTML; turn it into plain text so it sits in our own type styles.
export function toText(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\s*\[(…|\.\.\.)\]\s*$/, '…')
    .replace(/\s+/g, ' ')
    .trim();
}

// Returns [] when the feed can't be reached; the page then links to the blog only.
export async function fetchPosts(timeoutMs = 8000): Promise<Post[]> {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as WpPost[];
    return data.map((p) => ({
      date: p.date,
      link: p.link,
      title: toText(p.title.rendered),
      excerpt: toText(p.excerpt.rendered),
    }));
  } catch (err) {
    console.warn(`[blog] feed unavailable (${(err as Error).message}); rendering without posts`);
    return [];
  }
}
