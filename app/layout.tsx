import type { Metadata, Viewport } from 'next';
import { Sora, Inter } from 'next/font/google';
import './globals.css';

const display = Sora({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-sora' });
const text = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Gab | Web developer, designer and CSS NC II technician',
  description: 'Portfolio of Gab: websites, UI design, PC builds and networks. Based in the Philippines.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#1a2238' };

/* Runs before paint: turns on scroll reveals and the opening animation only when motion is allowed. */
const boot = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if('IntersectionObserver' in window)d.classList.add('js');if(scrollY<innerHeight*.5)d.classList.add('build','intro-on');})()`;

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
