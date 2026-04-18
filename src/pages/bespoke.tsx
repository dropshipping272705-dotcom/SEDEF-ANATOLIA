import React from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { styled } from '../../stitches.config';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, GlassWater, Clock } from 'lucide-react';

const PageWrapper = styled('div', {
  backgroundColor: '$background',
  minHeight: '100vh',
  paddingTop: '8rem',
  paddingBottom: '8rem',
});

const Container = styled('div', {
  maxWidth: '70rem',
  margin: '0 auto',
  padding: '0 1.5rem',
});

const Hero = styled('header', {
  display: 'flex',
  flexDirection: 'column',
  gap: '4rem',
  marginBottom: '8rem',
  '@md': {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

const HeroText = styled('div', {
  flex: 1,
});

const HeroImageWrapper = styled('div', {
  flex: 1,
  aspectRatio: '1',
  backgroundColor: '$surfaceLow',
  overflow: 'hidden',
  borderRadius: '0.5rem',
  position: 'relative',
});

const HeroImage = styled('img', {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  filter: 'brightness(0.7)',
});

const Title = styled('h1', {
  fontSize: '3.5rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  color: '$onSurface',
  lineHeight: 1.1,
  marginBottom: '2rem',
});

const Description = styled('p', {
  color: '$onSurfaceVariant',
  fontSize: '1.25rem',
  lineHeight: 1.8,
  marginBottom: '3rem',
  fontWeight: 300,
});

const ProcessGrid = styled('div', {
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '3rem',
  '@md': {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
});

const Step = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  padding: '2rem',
  backgroundColor: '$surfaceHigh',
  borderRadius: '0.25rem',
});

const IconWrapper = styled('div', {
  color: '$primary',
});

const StepTitle = styled('h3', {
  fontSize: '1.5rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  color: '$onSurface',
});

const StepDesc = styled('p', {
  color: '$onSurfaceVariant',
  fontSize: '0.875rem',
  lineHeight: 1.6,
});

const CTASection = styled('section', {
  marginTop: '10rem',
  textAlign: 'center',
  padding: '4rem',
  border: '1px solid $primary',
  borderRadius: '0.5rem',
  position: 'relative',
  overflow: 'hidden',
});

const CTAButton = styled('button', {
  padding: '1.25rem 3rem',
  backgroundColor: '$primary',
  color: '#3c2f00',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  border: 'none',
  borderRadius: '0.25rem',
  cursor: 'pointer',
  transition: 'all 0.3s',
  '&:hover': {
    filter: 'brightness(1.1)',
    transform: 'translateY(-2px)',
  }
});

export default function Bespoke() {
  return (
    <PageWrapper>
      <Head>
        <title>Bespoke | Sedef Anatolia</title>
      </Head>
      <Header />
      <Container>
        <Hero>
          <HeroText>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
              <Title>Your Scent, <br />Distilled.</Title>
              <Description>
                Collaborate with our master alchemist to formulate a fragrance that mirrors your unique narrative. A six-month journey of sensory exploration and alchemical precision.
              </Description>
              <CTAButton>Request Invitation</CTAButton>
            </motion.div>
          </HeroText>
          <HeroImageWrapper>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.5 }}>
              <HeroImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFEDsywt5POnKgeIq_kf3sk3-ZaYeShxnsGOZluqPHcGIKj15FrCGx5zck5kRY9pX22J4seUIuDkmZ2ZE1MiDo2BRak1XnWC1gZRpSbzse1kMTTAxO8cp8BAe4V95vsSUiLhnfZppzdOhH5lVOqf0Nf6n4wb7x0a5aoiRjYuId87yvD_OEjT1sXQJQEuHYKPI7a6PkoVzd7-AN_GCiBVJwI-aSY0SYDyG5BlasIpCD1hKVes8uV1g6bvVH68ApHudCnLi8-ygh-g" alt="Bespoke service" />
            </motion.div>
          </HeroImageWrapper>
        </Hero>

        <ProcessGrid>
          <Step>
            <IconWrapper><Calendar size={32} /></IconWrapper>
            <StepTitle>Phase I: Consultation</StepTitle>
            <StepDesc>A two-hour discourse on memory, preference, and the emotional landscape you wish to inhabit.</StepDesc>
          </Step>
          <Step>
            <IconWrapper><GlassWater size={32} /></IconWrapper>
            <StepTitle>Phase II: Formulation</StepTitle>
            <StepDesc>The alchemist crafts three preliminary directions using our vault's rarest raw materials.</StepDesc>
          </Step>
          <Step>
            <IconWrapper><Clock size={32} /></IconWrapper>
            <StepTitle>Phase III: Maturation</StepTitle>
            <StepDesc>The chosen elixir matures for twelve weeks before being housed in a hand-blown crystal vessel.</StepDesc>
          </Step>
        </ProcessGrid>
      </Container>
      <Footer />
    </PageWrapper>
  );
}
