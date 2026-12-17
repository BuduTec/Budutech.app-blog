
import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
export default function manifest(): MetadataRoute.Manifest { return { name: SITE.brand, short_name: 'BuduTech', start_url: '/', display: 'standalone', background_color: '#082d83', theme_color: '#082d83', icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }, { src: '/favicon.ico', sizes: '64x64', type: 'image/x-icon' }] }; }
