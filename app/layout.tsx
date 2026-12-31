
import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { SITE } from '@/lib/site';
import { JsonLd, organizationSchema, websiteSchema } from '@/lib/schema';
import { Analytics } from '@/components/analytics';
import Motion from "@/components/Motion";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.blogUrl),
  title: { default: 'BuduTech Knowledge Hub', template: '%s | BuduTech Knowledge Hub' },
  description: 'Guides on CAC registration in Nigeria, UK company registration, US LLC registration, compliance and business growth from BuduTech Services Limited.',
  alternates: {
    canonical: `${SITE.blogUrl}/`,
    types: { 'application/rss+xml': `${SITE.blogUrl}/rss.xml` },
  },
  icons: { icon: [{ url: `${SITE.mainUrl}/brand/favicon-32.png`, sizes: '32x32', type: 'image/png' }, { url: `${SITE.mainUrl}/brand/favicon-64.png`, sizes: '64x64', type: 'image/png' }], apple: [{ url: `${SITE.mainUrl}/brand/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' }] },
  openGraph: { title: 'BuduTech Knowledge Hub', description: 'CAC registration, UK and US company formation, compliance and business growth guides.', url: `${SITE.blogUrl}/`, siteName: SITE.brand, type: 'website', images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: 'BuduTech Knowledge Hub' }] },
  twitter: { card: 'summary_large_image', title: 'BuduTech Knowledge Hub', description: 'CAC registration, UK and US company formation, compliance and business growth guides.', images: [SITE.ogImage] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body><Motion />
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <Analytics />
        <Header /><main>{children}</main><Footer />
      </body>
    </html>
  );
}
