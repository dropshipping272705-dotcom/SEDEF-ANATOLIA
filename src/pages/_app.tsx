import type { AppProps } from 'next/app';
import Head from 'next/head';
import { globalStyles } from '../../stitches.config';

// Import Google fonts
import { Playfair_Display, Inter } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export default function App({ Component, pageProps }: AppProps) {
  globalStyles();
  
  return (
    <>
      <Head>
        <title>Sedef Anatolia</title>
        <meta name="description" content="Premium luxury perfume from Sedef Anatolia." />
      </Head>
      <div className={`${playfair.variable} ${inter.variable}`}>
        <Component {...pageProps} />
      </div>
    </>
  );
}
