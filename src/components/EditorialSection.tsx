import React from 'react';
import { styled } from '../../stitches.config';

const Section = styled('section', {
  padding: '8rem 1.5rem',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '5rem',
  backgroundColor: '$background',
  '@md': {
    flexDirection: 'row',
    padding: '8rem 4rem',
  },
});

const ImageColumn = styled('div', {
  width: '100%',
  position: 'relative',
  '@md': {
    width: '50%',
  },
});

const GlowEffect = styled('div', {
  position: 'absolute',
  top: '-2.5rem',
  left: '-2.5rem',
  width: '10rem',
  height: '10rem',
  backgroundColor: 'rgba(233, 195, 73, 0.1)',
  borderRadius: '50%',
  filter: 'blur(3rem)',
});

const MainImage = styled('img', {
  width: '100%',
  aspectRatio: '4 / 5',
  objectFit: 'cover',
  borderRadius: '0.125rem',
  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  position: 'relative',
  zIndex: 10,
});

const BlockAccent = styled('div', {
  position: 'absolute',
  bottom: '-1.5rem',
  right: '-1.5rem',
  width: '50%',
  aspectRatio: '1 / 1',
  backgroundColor: '$surfaceHighest',
  zIndex: 0,
});

const TextColumn = styled('div', {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
  '@md': {
    width: '50%',
  },
});

const Label = styled('span', {
  fontSize: '0.75rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.3em',
  color: '$primary',
  display: 'block',
});

const Heading = styled('h2', {
  fontSize: '2.25rem',
  fontFamily: '$serif',
  fontStyle: 'italic',
  lineHeight: 1.1,
  color: '$onSurface',
  margin: 0,
  '@md': {
    fontSize: '3.75rem',
  },
});

const NotItalic = styled('span', {
  fontStyle: 'normal',
});

const PhilosophyQuote = styled('p', {
  color: '$onSurfaceVariant',
  fontWeight: 300,
  lineHeight: 1.6,
  fontSize: '1.125rem',
  fontStyle: 'italic',
  margin: 0,
});

const FounderBlock = styled('div', {
  paddingTop: '1.5rem',
  marginTop: '1.5rem',
});

const FounderDetails = styled('p', {
  fontSize: '0.875rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  borderLeft: '2px solid $primary',
  paddingLeft: '1.5rem',
  margin: 0,
  color: '$onSurface',
});

const FounderTitle = styled('span', {
  color: '$primaryDim',
  opacity: 0.6,
  display: 'block',
  marginTop: '0.25rem',
});

export default function EditorialSection() {
  return (
    <Section>
      <ImageColumn>
        <GlowEffect />
        <MainImage src="/editorial_floral.png" alt="Mysterious midnight-blooming jasmine with golden pollen frost" />
        <BlockAccent />
      </ImageColumn>
      
      <TextColumn>
        <Label>Our Philosophy</Label>
        <Heading>
          The shadow <NotItalic>is as vital</NotItalic> as the light.
        </Heading>
        <PhilosophyQuote>
          "We believe that a fragrance should not just be worn; it should be inhabited. Like a secret told in a crowded room, it should only be fully understood by those who lean in close."
        </PhilosophyQuote>
        
        <FounderBlock>
          <FounderDetails>
            Jasper Vane<br/>
            <FounderTitle>Founder &amp; Alchemist</FounderTitle>
          </FounderDetails>
        </FounderBlock>
      </TextColumn>
    </Section>
  );
}
