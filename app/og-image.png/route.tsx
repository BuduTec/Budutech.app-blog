import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 84, background: '#082d83', color: 'white', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', width: 140, height: 140, alignItems: 'center', justifyContent: 'center', borderRadius: 36, background: 'rgba(255,255,255,0.14)', fontSize: 96, fontWeight: 800 }}>B</div>
        <div style={{ marginTop: 44, fontSize: 28, fontWeight: 700, letterSpacing: 4, color: '#b9d4ff' }}>BUDUTECH KNOWLEDGE HUB</div>
        <div style={{ marginTop: 18, fontSize: 64, fontWeight: 800, lineHeight: 1.15 }}>Business registration. Compliance. Growth. AI.</div>
        <div style={{ marginTop: 28, fontSize: 26, color: '#ddeBff' }}>blog.budutech.app</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
