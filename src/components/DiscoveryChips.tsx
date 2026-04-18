import React from 'react';
import { styled } from '../../stitches.config';

const Section = styled('section', {
  padding: '6rem 1.5rem',
  backgroundColor: '$surfaceHigh', // Using surface-container for stitch
  '@md': {
    padding: '6rem 4rem',
  },
});

const HeaderContainer = styled('div', {
  textAlign: 'center',
  marginBottom: '4rem',
});

const Heading = styled('h2', {
  fontSize: '1.875rem',
  fontFamily: '$serif',
  fontStyle: 'italic',
  color: '$onSurface',
  marginBottom: '1rem',
});

const SubHead = styled('p', {
  color: '$onSurfaceVariant',
  fontSize: '0.875rem',
  fontWeight: 300,
  maxWidth: '32rem',
  margin: '0 auto',
});

const ChipsContainer = styled('div', {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '1rem',
  maxWidth: '48rem',
  margin: '0 auto',
});

const Chip = styled('button', {
  padding: '0.75rem 2rem',
  borderRadius: '9999px',
  fontSize: '0.75rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  transition: 'all 0.3s',
  cursor: 'pointer',
  
  variants: {
    active: {
      true: {
        border: '1px solid $primary',
        backgroundColor: '$surfaceHighest',
        color: '$primary',
      },
      false: {
        border: '1px solid $outlineVariant',
        backgroundColor: 'transparent',
        color: '$onSurfaceVariant',
        '&:hover': {
          borderColor: '$primary',
          color: '$primary',
        }
      }
    }
  },
  defaultVariants: {
    active: false,
  }
});

export default function DiscoveryChips() {
  return (
    <Section>
      <HeaderContainer>
        <Heading>Discover Your Note</Heading>
        <SubHead>Select a temperament to begin your olfactory journey.</SubHead>
      </HeaderContainer>

      <ChipsContainer>
        <Chip active>Mysterious</Chip>
        <Chip>Opulent</Chip>
        <Chip>Nocturnal</Chip>
        <Chip>Botanical</Chip>
        <Chip>Smoky</Chip>
        <Chip>Mineral</Chip>
      </ChipsContainer>
    </Section>
  );
}
