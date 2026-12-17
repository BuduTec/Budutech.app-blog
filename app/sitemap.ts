
import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { getAllPosts, getCategories } from '@/lib/posts';
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts.reduce((max, p) => (p.updated > max ? p.updated : max), posts[0]?.updated ?? '2026-08-06');
  return [
    { url: `${SITE.blogUrl}/`, lastModified: new Date(latest) },
    { url: `${SITE.blogUrl}/blog/articles`, lastModified: new Date(latest) },
    { url: `${SITE.blogUrl}/blog/categories`, lastModified: new Date(latest) },
    ...getCategories().map((category) => ({
      url: `${SITE.blogUrl}/blog/categories/${category.toLowerCase().replace(/\s+/g, '-')}`,
      lastModified: new Date(latest),
    })),
    ...posts.map((post) => ({
      url: `${SITE.blogUrl}/blog/articles/${post.slug}`,
      lastModified: new Date(post.updated),
    })),
  ];
}
