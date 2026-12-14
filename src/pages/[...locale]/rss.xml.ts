import type { APIContext } from 'astro';
import { getRelativeLocaleUrl } from 'astro:i18n';
import rss from '@astrojs/rss';
import { LocaleTag, type Locale } from '@/constants/i18n';
import { getTranslation } from '@utils/i18n';
import { getPublishedPosts } from '@utils/blog';

export { getStaticPaths } from '@utils/i18n';

/**
 * Handles GET requests to generate a locale-specific RSS feed for the blog.
 * Filters published posts matching the current locale, sorts them newest first,
 * and constructs the RSS XML with proper language metadata.
 *
 * @param context - The Astro API context containing site data and middleware locals.
 * @returns A Promise resolving to the localized RSS XML `Response`.
 */
export async function GET(context: APIContext) {
  const { locale, t } = context.locals;
  const posts = await getPublishedPosts(locale);

  return rss({
    title: getTranslation(t, 'metaTitle'),
    description: getTranslation(t, 'metaDescription'),
    site: context.site!,
    customData: `<language>${LocaleTag[locale as Locale]}</language>`,
    items: posts.map((post) => {
      const slug = post.id.replace(`${locale}/`, '');

      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        link: getRelativeLocaleUrl(locale, `/blog/${slug}`),
        categories: post.data.skills,
      };
    }),
  });
}
