import React from 'react';
import { styled } from '../../stitches.config';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const Section = styled('section', {
  padding: '$6 1.5rem',
  backgroundColor: '$surfaceLow',
  '@md': {
    padding: '$8 4rem',
  },
});

const HeaderRow = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  marginBottom: '4rem',
});

const Title = styled('h2', {
  fontSize: '$5',
  fontFamily: '$serif',
  fontStyle: 'italic',
  color: '$onSurface',
  margin: 0,
  '@md': {
    fontSize: '1.875rem',
  },
});

const Subtitle = styled('p', {
  fontFamily: '$sans',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: '$primary',
  marginTop: '0.5rem',
});

const ArchiveLink = styled('button', {
  fontSize: '0.75rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  borderBottom: '1px solid rgba(233, 195, 73, 0.3)',
  paddingBottom: '0.25rem',
  color: '$onSurface',
  background: 'none',
  borderTop: 'none',
  borderLeft: 'none',
  borderRight: 'none',
  cursor: 'pointer',
  transition: 'color 0.3s',
  '&:hover': {
    color: '$primary',
  },
});

const Grid = styled('div', {
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '2rem',
  '@md': {
    gridTemplateColumns: 'repeat(12, 1fr)',
  },
});

const FeatureCard = styled('div', {
  position: 'relative',
  overflow: 'hidden',
  backgroundColor: '$surface',
  height: '600px',
  display: 'flex',
  flexDirection: 'column',
  '@md': {
    gridColumn: 'span 8',
  },
});

const FeatureImage = styled('img', {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  opacity: 0.8,
  transition: 'transform 0.7s',
  '&:hover': {
    transform: 'scale(1.05)',
  },
});

const FeatureGradient = styled('div', {
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(to top, rgba(74, 45, 48, 1), transparent, transparent)',
  pointerEvents: 'none',
});

const FeatureContent = styled('div', {
  position: 'relative',
  marginTop: 'auto',
  padding: '2.5rem',
  zIndex: 10,
});

const Badge = styled('span', {
  backgroundColor: 'rgba(233, 195, 73, 0.2)',
  color: '$primary',
  fontSize: '0.625rem',
  padding: '0.25rem 0.75rem',
  borderRadius: '9999px',
  border: '1px solid rgba(233, 195, 73, 0.3)',
  display: 'inline-block',
  marginBottom: '1rem',
});

const FeatureTitle = styled('h3', {
  fontSize: '3rem',
  fontFamily: '$serif',
  fontStyle: 'italic',
  marginBottom: '1rem',
  color: '$onSurface',
});

const FeatureDesc = styled('p', {
  maxWidth: '28rem',
  color: '$onSurfaceVariant',
  fontSize: '0.875rem',
  fontWeight: 300,
  marginBottom: '2rem',
});

const DiscoverButton = styled('button', {
  border: '1.5px solid $primary',
  color: '$primary',
  padding: '0.75rem 2rem',
  borderRadius: '0.5rem',
  fontSize: '0.75rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  background: 'transparent',
  cursor: 'pointer',
  transition: 'all 0.3s',
  '&:hover': {
    backgroundColor: '$primary',
    color: '#3c2f00',
  },
});

const VerticalColumn = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
  '@md': {
    gridColumn: 'span 4',
  },
});

const ServiceCard = styled('div', {
  backgroundColor: '$surfaceHigh',
  padding: '2rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  height: '100%',
  cursor: 'pointer',
  transition: 'background-color 0.3s',
  '&:hover': {
    backgroundColor: '$surfaceHighest',
  },
});

const ServiceTitle = styled('h4', {
  fontSize: '1.25rem',
  fontFamily: '$serif',
  fontStyle: 'italic',
  marginBottom: '0.5rem',
  color: '$onSurface',
});

const ServiceDesc = styled('p', {
  fontSize: '0.875rem',
  color: '$onSurfaceVariant',
  fontWeight: 300,
  lineHeight: 1.6,
});

const BookNow = styled('span', {
  fontSize: '0.75rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: '$primary',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

const SmallCard = styled('div', {
  position: 'relative',
  height: '280px',
  overflow: 'hidden',
  backgroundColor: '$surface',
});

const SmallImage = styled('img', {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  opacity: 0.7,
  transition: 'transform 0.5s',
  '&:hover': {
    transform: 'scale(1.1)',
  },
});

const SmallOverlay = styled('div', {
  position: 'absolute',
  inset: 0,
  backgroundColor: 'rgba(0,0,0,0.4)',
  pointerEvents: 'none',
});

const SmallContent = styled('div', {
  position: 'absolute',
  bottom: '1.5rem',
  left: '1.5rem',
  zIndex: 10,
});

const SmallTitle = styled('h4', {
  fontSize: '1.125rem',
  fontFamily: '$serif',
  fontStyle: 'italic',
  color: 'white',
});

const SmallSubtitle = styled('p', {
  fontSize: '0.75rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: '$primaryDim',
});

export default function BentoGallery() {
  return (
    <Section>
      <HeaderRow>
        <div>
          <Title>The Winter Solstice Selection</Title>
          <Subtitle>Curated Blends</Subtitle>
        </div>
        <ArchiveLink>View Archive</ArchiveLink>
      </HeaderRow>

      <Grid>
        <FeatureCard>
          <FeatureImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcfXdS2lO4Dmegsx1yiJ1mgmJRNijTKPTxYQzLuCCfAgpX1UN9qBlnBbnVjw47EwyjX4YzWuicGzegflkbw7rS4_GgPC6DMQSDxFVMbq51vawUbqAAycUIP0VY-4mxcbT4vHNjtEhu0kgRiZWiQ2ruxXrOtJ15HqDeeYVLCznL7PgDDflzk5fzqMat2XyeOCkhMhfKRzo8yzHZRmDmi1dFkDMCOaJBD9gIYBKtYWDsRtwU2sgAlujIIZ7KzeBz62y64QUgBDZCkQ" alt="Obsidian Bloom Perfume" />
          <FeatureGradient />
          <FeatureContent>
            <Badge>NEW RELEASE</Badge>
            <FeatureTitle>Obsidian Bloom</FeatureTitle>
            <FeatureDesc>
              Base notes of oud and damp earth, punctuated by the sharp sweetness of black violet.
            </FeatureDesc>
            <Link href="/product/1" passHref>
              <DiscoverButton>Discover the Scent</DiscoverButton>
            </Link>
          </FeatureContent>
        </FeatureCard>

        <VerticalColumn>
          <ServiceCard>
            <div>
              <Sparkles size={32} color="#e9c349" style={{ marginBottom: '1.5rem' }} />
              <ServiceTitle>Personal Alchemy</ServiceTitle>
              <ServiceDesc>
                Book a consultation with our master alchemist to create a fragrance that is uniquely yours.
              </ServiceDesc>
            </div>
            <div style={{ marginTop: '2rem' }}>
              <BookNow>
                Book Now <ArrowRight size={14} />
              </BookNow>
            </div>
          </ServiceCard>

          <SmallCard>
            <SmallImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQyy47NCjucOlmyT_E39TkcyqwxHa3nworN8KXplocNSQ53lXVztRBRqh59Dlr_fKqxIf68pevSfUzNe98tNUkCO5jkQqAeLnHcYEkvzD_W1oxM6FpLGIDpYJyVmGCdecyXQhihaCcRTaxDP1klf59Mrjn7IRpngNz1oxoNAZt5Y5KhrV3i7b8P2_oIYT6UkShUyAojrbPR0L7__vS5Lw2PeYOHuSFxK03GqxVZIHaDMV8KHR7dJtoP4wue51EqkFWTPdo7RUZzQ" alt="Atmosphere No. 4" />
            <SmallOverlay />
            <SmallContent>
              <SmallTitle>Atmosphere No. 4</SmallTitle>
              <SmallSubtitle>Home Collection</SmallSubtitle>
            </SmallContent>
          </SmallCard>
        </VerticalColumn>
      </Grid>
    </Section>
  );
}
