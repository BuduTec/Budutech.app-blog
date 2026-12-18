
import Link from 'next/link';
import { Search } from 'lucide-react';
import { SITE } from '@/lib/site';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <a href={`${SITE.blogUrl}/`} className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${SITE.mainUrl}/brand/budutech-logo-lockup-navy-480.png`} alt="BuduTech Services LTD, RC 9626592" width={480} height={85} className="h-11 w-auto max-w-[190px] object-contain sm:max-w-[220px]" />
          <span className="hidden text-xs font-semibold text-slate-500 xl:block">Knowledge Hub</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          <a href={`${SITE.mainUrl}/services`} className="btn-ghost">Services</a>
          <a href={`${SITE.blogUrl}/`} className="btn-ghost">Blog</a>
          <Link href="/blog/categories" className="btn-ghost">Categories</Link>
          <Link href="/blog/search" className="btn-ghost">Search</Link>
          <a href={`${SITE.mainUrl}/about`} className="btn-ghost">About</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/blog/search" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Search className="h-4 w-4" /> Search</Link>
          <a href={SITE.mainUrl} className="btn-primary hidden sm:inline-flex">Main Site</a>
        </div>
      </div>
    </header>
  );
}
