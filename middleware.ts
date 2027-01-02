import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PASSTHROUGH = ['/llms.txt','/rss.xml','/og-image.png','/og-image.svg','/favicon.ico','/icon.png','/manifest.webmanifest','/sitemap.xml','/robots.txt','/b148ff4eafdec5180fcbc95dff8d37e2.txt','/.well-known/security.txt','/security.txt'];

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const hostname = req.headers.get('host') || '';
  if (hostname.includes('blog.budutech.app')) {
    if (PASSTHROUGH.includes(url.pathname) || url.pathname.startsWith('/images/') || url.pathname.startsWith('/downloads/')) return NextResponse.next();
    // Canonical blog home is / on the subdomain; avoid duplicate /blog
    if (url.pathname === '/blog' || url.pathname === '/blog/') {
      url.pathname = '/';
      return NextResponse.redirect(url, 301);
    }
    if (!url.pathname.startsWith('/blog')) {
      url.pathname = `/blog${url.pathname}`;
      return NextResponse.rewrite(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|icon.png|og-image.png|og-image.svg|llms.txt|rss.xml|manifest.webmanifest|sitemap.xml|robots.txt|b148ff4eafdec5180fcbc95dff8d37e2.txt|\\.well-known/security\\.txt|security\\.txt).*)'],
};
