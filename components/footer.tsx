
import Link from 'next/link';
import { SITE } from '@/lib/site';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${SITE.mainUrl}/brand/budutech-logo-lockup-navy-480.png`} alt="BuduTech Services LTD, RC 9626592" width={480} height={85} className="h-12 w-auto max-w-[240px] object-contain" />
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">A knowledge platform for business registration, compliance, entrepreneurship, AI and practical business growth guidance.</p>
          </div>
          <div><h3 className="text-sm font-bold text-slate-950">Explore</h3><div className="mt-4 grid gap-2 text-sm text-slate-600"><a href={`${SITE.mainUrl}/services`}>Services</a><a href={`${SITE.blogUrl}/`}>Blog</a><Link href="/blog/categories">Categories</Link><Link href="/blog/search">Search</Link></div></div>
          <div><h3 className="text-sm font-bold text-slate-950">Legal</h3><div className="mt-4 grid gap-2 text-sm text-slate-600"><a href={`${SITE.mainUrl}/privacy`}>Privacy Policy</a><a href={`${SITE.mainUrl}/terms`}>Terms</a><a href={`${SITE.mainUrl}/contact`}>Contact</a></div></div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 BuduTech Services Limited.</span><span><a href={`mailto:${SITE.email}`}>{SITE.email}</a> · {SITE.blogUrl}</span></div>
      </div>
    </footer>
  );
}
