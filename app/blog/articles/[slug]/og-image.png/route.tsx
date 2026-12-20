import { ImageResponse } from 'next/og';
export const runtime = 'edge';
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let title = 'BuduTech Knowledge Hub';
  if (slug === 'us-llc-annual-tax-filing-non-us-residents') title = 'US LLC Tax Season: Annual Filing Guide for Non-US Residents';
  return new ImageResponse(
    (<div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 84, background: '#082d83', color: 'white', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, letterSpacing: 4, color: '#b9d4ff' }}>BUDUTECH SERVICES LIMITED</div>
      <div style={{ marginTop: 28, display: 'flex', fontSize: 62, fontWeight: 800, lineHeight: 1.15 }}>{title}</div>
      <div style={{ marginTop: 32, display: 'flex', fontSize: 28, color: '#ddebff' }}>Form 1065 due 15 March 2027. Form 5472 due 15 April 2027.</div>
      <div style={{ marginTop: 20, display: 'flex', fontSize: 24, color: '#b9d4ff' }}>blog.budutech.app</div>
    </div>),
    { width: 1200, height: 630 },
  );
}
