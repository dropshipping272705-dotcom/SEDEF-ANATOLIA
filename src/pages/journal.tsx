import React from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { styled } from '../../stitches.config';
import { motion } from 'framer-motion';

const PageWrapper = styled('div', {
  backgroundColor: '$background',
  minHeight: '100vh',
  paddingTop: '8rem',
});

const Container = styled('div', {
  maxWidth: '60rem',
  margin: '0 auto',
  padding: '0 1.5rem',
});

const HeaderSection = styled('header', {
  textAlign: 'center',
  marginBottom: '6rem',
});

const Title = styled('h1', {
  fontSize: '3.5rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  color: '$onSurface',
  marginBottom: '1rem',
});

const Subtitle = styled('p', {
  color: '$primary',
  textTransform: 'uppercase',
  letterSpacing: '0.3em',
  fontSize: '0.75rem',
});

const ArticleList = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '8rem',
});

const Article = styled('article', {
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
  '@md': {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

const ImageFrame = styled('div', {
  flex: '1',
  aspectRatio: '16 / 9',
  backgroundColor: '$surfaceLow',
  overflow: 'hidden',
  borderRadius: '0.25rem',
});

const Image = styled('img', {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  filter: 'sepia(0.2) brightness(0.8)',
});

const Content = styled('div', {
  flex: '1',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
});

const Date = styled('span', {
  color: '$onSurfaceVariant',
  fontSize: '0.75rem',
  fontFamily: '$body',
  letterSpacing: '0.1em',
});

const ArticleTitle = styled('h2', {
  fontSize: '2rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  color: '$onSurface',
});

const Excerpt = styled('p', {
  color: '$onSurfaceVariant',
  lineHeight: 1.7,
  fontWeight: 300,
});

const ReadMore = styled('button', {
  alignSelf: 'flex-start',
  padding: '0.75rem 1.5rem',
  border: '1px solid $primary',
  background: 'transparent',
  color: '$primary',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  fontSize: '0.75rem',
  cursor: 'pointer',
  transition: 'all 0.3s',
  '&:hover': {
    backgroundColor: '$primary',
    color: '#3c2f00',
  }
});

const articles = [
  {
    title: "The Alchemical Weight of Memory",
    date: "OCTOBER 24, 2025",
    excerpt: "Exploring how scent triggers dormant neural pathways, bringing fragmented pieces of the past into the present with startling clarity.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHXzWJvW_qK_PZ0_zW_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0_W_Q_Z0"
  },
  {
    title: "Midnight Jasmine: A Nightly Ritual",
    date: "SEPTEMBER 12, 2025",
    excerpt: "The harvesting of Sambac jasmine occurs when the moon is at its zenith, ensuring the oil retains its most mysterious and potent profile.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0bIjKosxtQPBB1ZoeiMtn40gBJkh-QDR9Q90TGVg8lSAnRKRoxsD4uQ9UHC4v8zYQMGJt16qHzsD_fdvps8Be2pl9YGBy7iv-cgFe432XnO3z6xC0pjLv9GAsRczKxfFdGIxMK7OL9W2BeJWN3ZZyt-upr8yeos_vGfyQvrVw8b_jCbxNkmEs0yDGah6jgubbcl9Cw29kf_RmbLi_dYNhhTJ9CTITQgyViIQp0L8pMyd_dtqAMFJS2HV4WWWPAbjUR3hlW6rHKw"
  }
];

export default function Journal() {
  return (
    <PageWrapper>
      <Head>
        <title>Journal | Sedef Anatolia</title>
      </Head>
      <Header />
      <Container>
        <HeaderSection>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Subtitle>Reflections & Records</Subtitle>
            <Title>The Alchemist's Journal</Title>
          </motion.div>
        </HeaderSection>

        <ArticleList>
          {articles.map((article, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
            >
              <Article>
                <ImageFrame>
                  <Image src={article.image} alt={article.title} />
                </ImageFrame>
                <Content>
                  <Date>{article.date}</Date>
                  <ArticleTitle>{article.title}</ArticleTitle>
                  <Excerpt>{article.excerpt}</Excerpt>
                  <ReadMore>Read Reflection</ReadMore>
                </Content>
              </Article>
            </motion.div>
          ))}
        </ArticleList>
      </Container>
      <Footer />
    </PageWrapper>
  );
}
