import { Locale, defaultLocale } from '@/constants/i18n';
import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Retrieves published blog posts filtered by locale and sorted by publication date (newest first).
 * In development mode, draft posts are also included.
 *
 * @param {string} [locale] - Optional locale prefix (e.g., 'es', 'en') to filter posts by language.
 * @returns {Promise<Array<CollectionEntry<'blog'>>>} Sorted array of matching blog post entries.
 */
export async function getPublishedPosts(
  locale?: string,
): Promise<Array<CollectionEntry<'blog'>>> {
  const posts = await getCollection('blog', ({ id, data }) => {
    const isLocaleMatch = locale ? id.startsWith(`${locale}/`) : true;
    const isPublished = import.meta.env.PROD ? data.draft !== true : true;

    return isLocaleMatch && isPublished;
  });

  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

/**
 * Calculates the estimated reading time in minutes for a given text content.
 * Strips HTML tags and basic Markdown syntax before counting words.
 *
 * @param {string | undefined} content - The raw Markdown or HTML string of the post.
 * @returns {number} The estimated reading time in minutes (minimum of 1).
 */
export function getReadingTime(content: string | undefined): number {
  const cleanText = (content ?? '')
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/[#*`~>[\]()]/g, '');
  const words = cleanText.trim().split(/\s+/).filter(Boolean).length;
  const wordsPerMinute = 200;

  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

/**
 * Builds the localized URL path for the RSS feed without a trailing slash.
 *
 * @param locale - The active locale identifier.
 * @returns The relative RSS feed path (e.g., `'/rss.xml'` or `'/es/rss.xml'`).
 */
export function getRssUrl(locale: Locale): string {
  return locale === defaultLocale ? '/rss.xml' : `/${locale}/rss.xml`;
}
