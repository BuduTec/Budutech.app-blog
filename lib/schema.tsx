import { SITE } from '@/lib/site';
import type { PostMeta } from '@/lib/posts';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.mainUrl}/#organization`,
  name: SITE.brand,
  url: SITE.mainUrl,
  logo: `${SITE.mainUrl}/brand/budutech-icon-512.png`,
  email: SITE.email,
  telephone: SITE.phoneDisplay,
  identifier: SITE.rcNumber,
  founder: { '@type': 'Person', name: SITE.founder },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Port Harcourt',
    addressRegion: 'Rivers State',
    addressCountry: 'NG',
  },
  sameAs: [...SITE.sameAs],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.blogUrl}/#website`,
  name: 'BuduTech Knowledge Hub',
  url: `${SITE.blogUrl}/`,
  publisher: { '@id': `${SITE.mainUrl}/#organization` },
  inLanguage: 'en-NG',
};

export const authorSchema = {
  '@type': 'Person',
  '@id': `${SITE.blogUrl}/blog/author/elu-buduka-emmanuel#person`,
  name: SITE.founder,
  url: `${SITE.blogUrl}/blog/author/elu-buduka-emmanuel`,
  jobTitle: 'Founder',
  worksFor: { '@id': `${SITE.mainUrl}/#organization` },
  sameAs: ['https://www.linkedin.com/in/elubudukaemmanuel'],
};

export function blogPostingSchema(post: PostMeta) {
  const url = `${SITE.blogUrl}/blog/articles/${post.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.seoDescription,
    url,
    mainEntityOfPage: url,
    image: post.image ? `${SITE.blogUrl}${post.image}` : SITE.ogImage,
    datePublished: post.date,
    dateModified: post.updated,
    author: authorSchema,
    publisher: { '@id': `${SITE.mainUrl}/#organization` },
    isPartOf: { '@id': `${SITE.blogUrl}/#website` },
    articleSection: post.category,
    inLanguage: 'en-NG',
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function collectionSchema(name: string, url: string, posts: PostMeta[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    url,
    isPartOf: { '@id': `${SITE.blogUrl}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts.map((post, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: post.title,
        url: `${SITE.blogUrl}/blog/articles/${post.slug}`,
      })),
    },
  };
}

export function JsonLd({ data }: { data: unknown }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
