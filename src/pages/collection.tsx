import Head from 'next/head';
import Header from '../components/Header';
import CollectionPage from '../components/CollectionPage';
import Footer from '../components/Footer';
import AuthWishlist from '../components/AuthWishlist';
import { styled } from '../../stitches.config';

const ContentWrapper = styled('div', {
  backgroundColor: '$background',
});

export default function Collection() {
  return (
    <>
      <Head>
        <title>Collection | Sedef Anatolia</title>
        <meta name="description" content="Explore our curated collection of luxury fragrances." />
      </Head>

      <Header />
      <AuthWishlist />
      
      <ContentWrapper>
        <CollectionPage />
      </ContentWrapper>

      <Footer />
    </>
  );
}
