import type { Metadata } from 'next';
import { SITE } from '@/lib/site';
import { getAllPosts } from '@/lib/posts';
import { JsonLd, authorSchema, breadcrumbSchema } from '@/lib/schema';

const url = `${SITE.blogUrl}/blog/author/elu-buduka-emmanuel`;

export const metadata: Metadata = {
  title: 'Elu Buduka Emmanuel — Author',
  description:
    'Elu Buduka Emmanuel is the founder of BuduTech Services Limited (RC 9626592), Port Harcourt, Nigeria. He writes the BuduTech Knowledge Hub guides on CAC, UK and US company registration.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Elu Buduka Emmanuel — Author | BuduTech Knowledge Hub',
    description:
      'Founder of BuduTech Services Limited. Author of the BuduTech guides on business registration and compliance.',
    url,
    type: 'profile',
    images: [{ url: SITE.ogImage, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: [SITE.ogImage] },
};

export default function AuthorPage() {
  const posts = getAllPosts().filter((p) => p.author === SITE.founder);
  return (
    <div className="container-page py-12 sm:py-16">
      <JsonLd data={{ '@context': 'https://schema.org', ...authorSchema, mainEntityOfPage: url }} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: `${SITE.blogUrl}/` },
          { name: 'Author', url },
        ])}
      />
      <div className="small-label">Author</div>
      <h1 className="h1 mt-3 max-w-4xl">Elu Buduka Emmanuel</h1>
      <p className="lead mt-5 max-w-3xl">
        Founder of BuduTech Services Limited ({SITE.rcNumber}), a business and technology
        solutions company based in Port Harcourt, Rivers State, Nigeria. BuduTech began in
        January 2023 and was incorporated in July 2026.
      </p>
      <p className="lead mt-4 max-w-3xl">
        He writes these guides from the work BuduTech does with Nigerian founders: CAC business
        name, limited company and NGO registration, annual returns, and UK and US company
        formation routes. BuduTech is an independent private company, not CAC or any government
        agency.
      </p>

      <div className="card mt-10 max-w-3xl p-6">
        <div className="small-label">How these guides are written</div>
        <ul className="mt-4 grid gap-3 text-sm leading-7 text-slate-700">
          <li>Official sources first: CAC, GOV.UK, Companies House, IRS and similar registries, linked in each guide with the date checked.</li>
          <li>Official fees and BuduTech service prices are always shown separately. Where a price is not verified, the guide says Custom quote.</li>
          <li>No approval guarantees, no invented statistics, no accreditation claims. Guides are general information, not legal or tax advice.</li>
          <li>Updated dates change only when the content actually changes.</li>
        </ul>
        <p className="mt-4 text-sm leading-7 text-slate-700">
          Contact: <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · {SITE.phoneDisplay} ·{' '}
          <a href={SITE.mainUrl}>budutech.app</a>
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-black tracking-tight text-slate-950">
        Articles by Elu Buduka Emmanuel
      </h2>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <a key={post.slug} href={`/blog/articles/${post.slug}`} className="card p-5 hover:shadow-glow">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-budutech-700">
              {post.category}
            </div>
            <div className="mt-2 font-bold text-slate-950">{post.title}</div>
            <div className="mt-2 text-sm text-slate-600">Updated {post.updated}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
