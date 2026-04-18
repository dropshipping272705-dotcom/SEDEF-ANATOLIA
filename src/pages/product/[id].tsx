import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { styled } from '../../../stitches.config';
import { products } from '../../components/CollectionPage';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, ArrowLeft, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import Link from 'next/link';

const PageWrapper = styled('div', {
  backgroundColor: '$background',
  minHeight: '100vh',
  paddingTop: '6rem',
});

const Container = styled('div', {
  maxWidth: '80rem',
  margin: '0 auto',
  padding: '0 1.5rem',
  '@md': {
    padding: '0 4rem',
  },
});

const BackLink = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: '$onSurfaceVariant',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  cursor: 'pointer',
  marginBottom: '3rem',
  transition: 'color 0.3s',
  '&:hover': {
    color: '$primary',
  }
});

const ProductLayout = styled('div', {
  display: 'grid',
  gap: '4rem',
  gridTemplateColumns: '1fr',
  '@md': {
    gridTemplateColumns: '1fr 1fr',
  },
});

const ImageColumn = styled('div', {
  position: 'relative',
});

const MainImageFrame = styled('div', {
  width: '100%',
  aspectRatio: '4 / 5',
  overflow: 'hidden',
  backgroundColor: '$surfaceLow',
  borderRadius: '0.25rem',
});

const MainImage = styled('img', {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

const DetailsColumn = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
});

const HeaderSection = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

const Category = styled('span', {
  color: '$primary',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.3em',
});

const Title = styled('h1', {
  fontSize: '3rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  color: '$onSurface',
  lineHeight: 1.1,
  '@md': {
    fontSize: '4rem',
  },
});

const Price = styled('div', {
  fontSize: '1.75rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  color: '$onSurface',
});

const Description = styled('p', {
  color: '$onSurfaceVariant',
  lineHeight: 1.8,
  fontSize: '1.125rem',
  fontWeight: 300,
});

const ScentNotes = styled('div', {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '1rem',
  padding: '1.5rem 0',
  borderTop: '1px solid $outlineVariant',
  borderBottom: '1px solid $outlineVariant',
});

const NoteBox = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

const NoteLabel = styled('span', {
  fontSize: '0.625rem',
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  color: '$primary',
});

const NoteValue = styled('span', {
  fontSize: '0.875rem',
  color: '$onSurface',
});

const PurchaseSection = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
});

const QuantityWrapper = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
});

const QtyBtn = styled('button', {
  width: '2.5rem',
  height: '2.5rem',
  border: '1px solid $outlineVariant',
  background: 'transparent',
  color: '$onSurface',
  cursor: 'pointer',
  '&:hover': {
    borderColor: '$primary',
  }
});

const ButtonRow = styled('div', {
  display: 'flex',
  gap: '1rem',
});

const AddToBagBtn = styled('button', {
  flex: 1,
  padding: '1.25rem',
  backgroundColor: '$primary',
  color: '#3c2f00',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  border: 'none',
  borderRadius: '0.25rem',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.75rem',
  transition: 'all 0.3s',
  '&:hover': {
    filter: 'brightness(1.1)',
    transform: 'translateY(-2px)',
  }
});

const WishlistBtn = styled('button', {
  width: '4rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid $outlineVariant',
  background: 'transparent',
  color: '$primary',
  borderRadius: '0.25rem',
  cursor: 'pointer',
  transition: 'all 0.3s',
  '&:hover': {
    borderColor: '$primary',
    backgroundColor: '$surfaceHigh',
  }
});

const UtilityRow = styled('div', {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '1rem',
  marginTop: '1rem',
});

const UtilityItem = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.5rem',
  textAlign: 'center',
  color: '$onSurfaceVariant',
  fontSize: '0.625rem',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
});

export default function ProductPage() {
  const router = useRouter();
  const { id } = router.query;
  const [qty, setQty] = useState(1);

  const product = products.find(p => p.id === Number(id)) || products[0];

  if (!router.isReady) return null;

  return (
    <PageWrapper>
      <Head>
        <title>{product.name} | Sedef Anatolia</title>
      </Head>
      <Header />
      
      <Container>
        <Link href="/collection" passHref>
          <BackLink>
            <ArrowLeft size={16} />
            Back to Collection
          </BackLink>
        </Link>

        <ProductLayout>
          <ImageColumn>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              <MainImageFrame>
                <MainImage src={product.image} alt={product.name} />
              </MainImageFrame>
            </motion.div>
          </ImageColumn>

          <DetailsColumn>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <HeaderSection>
                <Category>The Nocturnal Collection</Category>
                <Title>{product.name}</Title>
                <Price>{product.price}</Price>
              </HeaderSection>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Description>
                A profound exploration of {product.notes.toLowerCase()}. This scent captures the transition from dusk to deep midnight, lingering on the skin like a whispered secret in an ancient library.
              </Description>
            </motion.div>

            <ScentNotes>
              <NoteBox>
                <NoteLabel>Top</NoteLabel>
                <NoteValue>Saffron</NoteValue>
              </NoteBox>
              <NoteBox>
                <NoteLabel>Heart</NoteLabel>
                <NoteValue>Black Rose</NoteValue>
              </NoteBox>
              <NoteBox>
                <NoteLabel>Base</NoteLabel>
                <NoteValue>Agarwood</NoteValue>
              </NoteBox>
            </ScentNotes>

            <PurchaseSection>
              <QuantityWrapper>
                <QtyBtn onClick={() => setQty(Math.max(1, qty - 1))}>-</QtyBtn>
                <span style={{ color: 'white', width: '2rem', textAlign: 'center' }}>{qty}</span>
                <QtyBtn onClick={() => setQty(qty + 1)}>+</QtyBtn>
              </QuantityWrapper>

              <ButtonRow>
                <AddToBagBtn onClick={() => alert('Added to alchemical bag')}>
                  <ShoppingBag size={20} />
                  Add to Bag
                </AddToBagBtn>
                <WishlistBtn>
                  <Heart size={20} />
                </WishlistBtn>
              </ButtonRow>

              <UtilityRow>
                <UtilityItem>
                  <Truck size={18} />
                  <span>Elite Shipping</span>
                </UtilityItem>
                <UtilityItem>
                  <RefreshCw size={18} />
                  <span>30-Day Returns</span>
                </UtilityItem>
                <UtilityItem>
                  <ShieldCheck size={18} />
                  <span>Certified Pure</span>
                </UtilityItem>
              </UtilityRow>
            </PurchaseSection>
          </DetailsColumn>
        </ProductLayout>
      </Container>
      
      <Footer />
    </PageWrapper>
  );
}
