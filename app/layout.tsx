import type { Metadata, Viewport } from 'next';
import { Sora, Inter } from 'next/font/google';
import './globals.css';

const display = Sora({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-sora' });
const text = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter' });

const icon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#1a2238"/><text x="16" y="22" text-anchor="middle" font-family="Arial" font-weight="700" font-size="16" fill="#22d3ee">G</text></svg>')}`;

export const metadata: Metadata = {
  icons: { icon },
  title: 'Gab | Web developer, designer and CSS NC II technician',
  description: 'Portfolio of Gab: websites, UI design, PC builds and networks. Based in the Philippines.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#1a2238' };

/* Runs before paint: applies a saved light/dark choice, turns on scroll reveals and the opening animation only when motion is allowed.
   The opening plays once per visitor, never on a deep link such as /#contact, and clears itself if the page script fails to load. */
const boot = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.dataset.theme=t}catch(e){}if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if('IntersectionObserver' in window)d.classList.add('js');var s=location.hash.length>1;try{s=s||localStorage.getItem('intro')==='seen';localStorage.setItem('intro','seen')}catch(e){}if(s)return;d.classList.add('build','intro-on');setTimeout(function(){d.classList.remove('build','intro-on')},10000);})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
