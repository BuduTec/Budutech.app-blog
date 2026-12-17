import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { getAllPosts, getCategories } from '@/lib/posts';

// lastmod must be verifiably accurate or Google ignores it: use each post's
// real updated date, and each category's newest post — not one global date.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts.reduce((max, p) => (p.updated > max ? p.updated : max), posts[0]?.updated ?? '2026-08-06');
  const categoryLatest = (category: string) =>
    posts
      .filter((p) => p.category === category)
      .reduce((max, p) => (p.updated > max ? p.updated : max), '2026-08-06');
  return [
    { url: `${SITE.blogUrl}/`, lastModified: new Date(latest) },
    { url: `${SITE.blogUrl}/blog/articles`, lastModified: new Date(latest) },
    { url: `${SITE.blogUrl}/blog/categories`, lastModified: new Date(latest) },
    { url: `${SITE.blogUrl}/blog/author/elu-buduka-emmanuel`, lastModified: new Date(latest) },
    ...getCategories().map((category) => ({
      url: `${SITE.blogUrl}/blog/categories/${category.toLowerCase().replace(/\s+/g, '-')}`,
      lastModified: new Date(categoryLatest(category)),
    })),
    ...posts.map((post) => ({
      url: `${SITE.blogUrl}/blog/articles/${post.slug}`,
      lastModified: new Date(post.updated),
    })),
  ];
}
