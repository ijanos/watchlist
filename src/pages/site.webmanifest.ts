import small from '../assets/android-chrome-192x192.png';
import large from '../assets/android-chrome-512x512.png';

export function GET() {
 return Response.json(
  {
   name: '',
   short_name: '',
   icons: [
    { src: small.src, sizes: '192x192', type: 'image/png' },
    { src: large.src, sizes: '512x512', type: 'image/png' },
   ],
   theme_color: '#ffffff',
   background_color: '#ffffff',
   display: 'standalone',
  },
  { headers: { 'Content-Type': 'application/manifest+json' } },
 );
}
