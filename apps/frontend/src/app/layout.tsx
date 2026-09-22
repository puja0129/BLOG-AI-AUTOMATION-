import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: 'BlogAI Studio — AI-Powered Content Intelligence',
    template: '%s | BlogAI Studio',
  },
  description:
    'AI-powered blog generation and content checking platform. Create, analyze, and optimize your content with calm, premium editorial intelligence.',
  keywords: ['AI blog', 'content checker', 'SEO', 'blog generator', 'AI writing'],
  authors: [{ name: 'BlogAI Studio' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#F7F5F0',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'BlogAI Studio',
    title: 'BlogAI Studio — AI-Powered Content Intelligence',
    description: 'AI-powered blog generation and content checking platform',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {/* Anti-flash theme script — runs synchronously before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('blogai_theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
