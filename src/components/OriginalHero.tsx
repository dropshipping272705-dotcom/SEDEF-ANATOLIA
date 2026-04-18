import React from 'react';
import { styled } from '../../stitches.config';
import { motion } from 'framer-motion';

const HeroSection = styled('section', {
  position: 'relative',
  minHeight: '795px',
  display: 'flex',
  alignItems: 'center',
  padding: '0 1.5rem',
  overflow: 'hidden',
  '@md': {
    padding: '0 4rem',
  },
});

const BackgroundContainer = styled('div', {
  position: 'absolute',
  inset: 0,
  zIndex: 0,
});

const BackgroundImage = styled('img', {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  opacity: 0.6,
  mixBlendMode: 'luminosity',
  filter: 'grayscale(100%) contrast(1.25)',
});

const BackgroundGradient = styled('div', {
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(to right, $surface 0%, rgba(36, 12, 16, 0.4) 50%, transparent 100%)',
});

const ContentContainer = styled('div', {
  position: 'relative',
  zIndex: 10,
  maxWidth: '56rem', // max-w-4xl
});

const HeroTitle = styled('h1', {
  fontSize: '3rem',
  fontFamily: '$serif',
  fontStyle: 'italic',
  lineHeight: 1.1,
  color: '$onSurface',
  letterSpacing: '-0.025em',
  margin: 0,
  '@md': {
    fontSize: '6rem', // text-8xl
  },
});

const TitleHighlight = styled('span', {
  color: '$primary',
  display: 'block',
  fontStyle: 'normal',
});

const TitleSubtitle = styled('span', {
  fontSize: '1.875rem',
  display: 'block',
  marginTop: '1rem',
  fontWeight: 300,
  letterSpacing: '0.1em',
  opacity: 0.8,
  fontFamily: '$sans', // font-light tracking-widest
  '@md': {
    fontSize: '3rem',
  },
});

const ActionRow = styled('div', {
  marginTop: '3rem',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '2rem',
  '@md': {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

const PrimaryButton = styled('button', {
  background: 'linear-gradient(135deg, #e9c349 0%, #4c3b00 100%)',
  color: '#3c2f00',
  fontFamily: '$sans',
  fontWeight: 'bold',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.15em',
  padding: '1.25rem 2.5rem',
  borderRadius: '0.5rem',
  border: 'none',
  cursor: 'pointer',
  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)',
  transition: 'all 0.3s',
  '&:hover': {
    filter: 'brightness(1.1)',
  },
});

const Description = styled('div', {
  maxWidth: '20rem',
  fontSize: '0.875rem',
  color: '$onSurfaceVariant',
  fontWeight: 300,
  lineHeight: 1.6,
  borderLeft: '1px solid rgba(88, 65, 65, 0.3)', // border-outline-variant/30
  paddingLeft: '1.5rem',
  fontFamily: '$sans',
});

const LayeredText = styled('div', {
  position: 'absolute',
  right: '-5rem',
  top: '25%',
  userSelect: 'none',
  pointerEvents: 'none',
  opacity: 0.03,
  fontSize: '20rem',
  fontFamily: '$serif',
  fontStyle: 'italic',
  whiteSpace: 'nowrap',
  color: '$onSurface',
});

export default function OriginalHero() {
  return (
    <HeroSection>
      <BackgroundContainer>
        <BackgroundImage 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0bIjKosxtQPBB1ZoeiMtn40gBJkh-QDR9Q90TGVg8lSAnRKRoxsD4uQ9UHC4v8zYQMGJt16qHzsD_fdvps8Be2pl9YGBy7iv-cgFe432XnO3z6xC0pjLv9GAsRczKxfFdGIxMK7OL9W2BeJWN3ZZyt-upr8yeos_vGfyQvrVw8b_jCbxNkmEs0yDGah6jgubbcl9Cw29kf_RmbLi_dYNhhTJ9CTITQgyViIQp0L8pMyd_dtqAMFJS2HV4WWWPAbjUR3hlW6rHKw" 
          alt="Luxury perfume dark background" 
        />
        <BackgroundGradient />
      </BackgroundContainer>
      
      <ContentContainer>
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
        >
          <HeroTitle>
            Captured <TitleHighlight>Midnight</TitleHighlight>
            <TitleSubtitle>A Symphony of Shadows</TitleSubtitle>
          </HeroTitle>
        </motion.div>
        
        <ActionRow>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ zIndex: 20, position: 'relative' }}
          >
            <PrimaryButton onClick={() => window.location.href = '/collection'}>
              Explore Fragrances
            </PrimaryButton>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <Description>
              Alchemy isn't just about transformation; it's about finding the soul in the darkness. Our nocturnal collection celebrates the unseen.
            </Description>
          </motion.div>
        </ActionRow>
      </ContentContainer>
      
      <LayeredText>ALCHEMY</LayeredText>
    </HeroSection>
  );
}
