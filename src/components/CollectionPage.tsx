import React from 'react';
import { styled } from '../../stitches.config';
import { Heart } from 'lucide-react';
import Link from 'next/link';

const Main = styled('main', {
  paddingTop: '6rem',
  paddingBottom: '8rem',
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
  maxWidth: '80rem',
  marginLeft: 'auto',
  marginRight: 'auto',
});

const CollectionHero = styled('section', {
  marginBottom: '6rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '3rem',
  alignItems: 'flex-end',
  '@md': {
    flexDirection: 'row',
  },
});

const HeroImageWrapper = styled('div', {
  width: '100%',
  position: 'relative',
  overflow: 'hidden',
  height: '530px',
  '@md': {
    width: '50%',
  },
});

const HeroImg = styled('img', {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  filter: 'grayscale(100%) brightness(75%)',
  transition: 'all 0.7s',
  '&:hover': {
    filter: 'grayscale(0%)',
  },
});

const HeroOverlay = styled('div', {
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(to top, $surface, transparent)',
  opacity: 0.6,
});

const HeroTextWrapper = styled('div', {
  width: '100%',
  '@md': {
    width: '50%',
    paddingBottom: '3rem',
  },
});

const HeroTitle = styled('h2', {
  fontSize: '3rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  lineHeight: 1,
  marginBottom: '1.5rem',
  '@md': {
    fontSize: '4.5rem',
  },
});

const ColorHighlight = styled('span', {
  color: '$primary',
});

const HeroDesc = styled('p', {
  color: '$onSurfaceVariant',
  fontFamily: '$body',
  letterSpacing: '0.025em',
  fontSize: '0.875rem',
  maxWidth: '28rem',
});

const CategoryChips = styled('div', {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.75rem',
  marginBottom: '4rem',
  justifyContent: 'center',
});

const Chip = styled('span', {
  padding: '0.5rem 1.5rem',
  borderRadius: '9999px',
  border: '1px solid $outlineVariant',
  color: '$onSurfaceVariant',
  fontSize: '0.75rem',
  fontFamily: '$body',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  cursor: 'pointer',
  transition: 'all 0.3s',
  '&:hover': {
    borderColor: '$primary',
  },
  variants: {
    active: {
      true: {
        borderColor: '$primary',
        color: '$primary',
        backgroundColor: '$surfaceHigh',
      }
    }
  }
});

const ProductGrid = styled('div', {
  display: 'grid',
  gridTemplateColumns: '1fr',
  gapX: '2rem',
  gapY: '6rem',
  '@md': {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  '@lg': {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
});

const ProductItem = styled('div', {
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  variants: {
    shifted: {
      true: {
        '@lg': {
          marginTop: '6rem',
        }
      }
    }
  }
});

const ImageWrapper = styled('div', {
  position: 'relative',
  overflow: 'hidden',
  backgroundColor: '$surfaceLow',
  aspectRatio: '4 / 5',
});

const ProductImage = styled('img', {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  mixBlendMode: 'luminosity',
  transition: 'all 0.7s',
  '&:hover': {
    mixBlendMode: 'normal',
  },
});

const WishlistBtn = styled('button', {
  position: 'absolute',
  top: '1.5rem',
  right: '1.5rem',
  zIndex: 10,
  padding: '0.5rem',
  borderRadius: '9999px',
  backgroundColor: 'rgba(36, 12, 16, 0.5)',
  backdropFilter: 'blur(8px)',
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

const ActionOverlay = styled('div', {
  position: 'absolute',
  bottom: 0,
  left: 0,
  width: '100%',
  height: '50%',
  background: 'linear-gradient(to top, rgba(74, 45, 48, 0.8), transparent)',
  transform: 'translateY(100%)',
  transition: 'transform 0.5s',
  display: 'flex',
  alignItems: 'end',
  padding: '2rem',
  zIndex: 2,
  [`${ProductItem}:hover &`]: {
    transform: 'translateY(0)',
  },
});

const DiscoverBtn = styled('button', {
  width: '100%',
  background: 'linear-gradient(135deg, #e9c349 0%, #4c3b00 100%)',
  color: '$onPrimary',
  fontFamily: '$body',
  fontSize: '0.75rem',
  fontWeight: 'bold',
  padding: '1rem 0',
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  borderRadius: '0.5rem',
  border: 'none',
  cursor: 'pointer',
});

const ProductMeta = styled('div', {
  marginTop: '2rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
});

const ProductName = styled('h3', {
  fontSize: '1.5rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  color: '$onSurface',
});

const ProductNotes = styled('p', {
  fontSize: '0.75rem',
  fontFamily: '$body',
  letterSpacing: '0.1em',
  color: '$onSurfaceVariant',
  textTransform: 'uppercase',
  marginTop: '0.25rem',
});

const ProductPrice = styled('span', {
  color: '$primary',
  fontFamily: '$heading',
  fontStyle: 'italic',
  fontSize: '1.25rem',
});

const CTASection = styled('section', {
  marginTop: '8rem',
  marginBottom: '4rem',
  paddingTop: '6rem',
  borderTop: '1px solid rgba(88, 65, 65, 0.2)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
});

const CTATitle = styled('h2', {
  fontSize: '2.25rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  marginBottom: '2rem',
});

const CTADesc = styled('p', {
  maxWidth: '42rem',
  color: '$onSurfaceVariant',
  marginBottom: '3rem',
  fontFamily: '$body',
});

const FormWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  width: '100%',
  maxWidth: '28rem',
  '@sm': {
    flexDirection: 'row',
  },
});

const EmailInput = styled('input', {
  flex: 1,
  backgroundColor: 'transparent',
  border: 'none',
  borderBottom: '1px solid $outlineVariant',
  padding: '1rem',
  fontSize: '0.875rem',
  fontFamily: '$body',
  letterSpacing: '0.1em',
  color: '$onSurface',
  '&:focus': {
    outline: 'none',
    borderColor: '$primary',
  },
});

const SubscribeBtn = styled('button', {
  padding: '1rem 2rem',
  border: '1px solid $primary',
  color: '$primary',
  fontSize: '0.75rem',
  fontFamily: '$body',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  background: 'transparent',
  cursor: 'pointer',
  transition: 'all 0.3s',
  '&:hover': {
    backgroundColor: '$primary',
    color: '$onPrimary',
  },
});

const SideAnchors = styled('div', {
  display: 'none',
  position: 'fixed',
  right: '2rem',
  top: '50%',
  transform: 'translateY(-50%)',
  flexDirection: 'column',
  gap: '2rem',
  zIndex: 50,
  '@md': {
    display: 'flex',
  },
});

const AnchorLine = styled('div', {
  height: '3rem',
  width: '1px',
  backgroundColor: '$outlineVariant',
  margin: '0 auto',
});

const VerticalLink = styled('a', {
  fontSize: '10px',
  fontFamily: '$body',
  textTransform: 'uppercase',
  letterSpacing: '0.3em',
  transform: 'rotate(90deg)',
  color: '$onSurfaceVariant',
  whiteSpace: 'nowrap',
  transition: 'color 0.3s',
  '&:hover': {
    color: '$primary',
  },
  variants: {
    active: {
      true: {
        color: '$primary',
      }
    }
  }
});

export const products = [
  { id: 1, name: 'Nuit de Oud', notes: 'Saffron, Agarwood, Incense', price: '₹19,500', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjRI6rekqexjzfqSkJKxHbEU7AdMxwF1ID0zTgSquS5JNd0-1xg0zORvIxqH1lZKCUSWrI2T8Jr9TeUEQx8tV55IrkOowAijRddLRhe_kw31pr2VxJwIqjrn9Ea3SxKis4C5t-93QJ43Qc3dSNR2Bsvrt5fm0ymDp_JobqV2gbCISjw1vat4RKEKLqK5aKQfw9lSnMP5uSbZ4yrnbod_qplAwteb8zj_PVOvEusDtjaQa3LUU9JshFZwfJjLOfEBJouMRRS5oTvA' },
  { id: 2, name: 'Midnight Velvet', notes: 'Dark Rose, Patchouli, Amber', price: '₹16,400', shifted: true, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLSgUl6ZYquDt2z4rdd5SImlS7d3zpwiTZqLfMLVq3wqK3jgMyK92TUaWt3P5EQeBWaXRmvAkCxRFC08r5x3Vnvu41TjxXMV9cr1NY9alg9qayWWdc0k-rg66_LUpT2n8PLHhfVbdTuHbULeeLxWY6m99t0X_xKpqY-SAyasFfb_1TpyRlkIquyfM_VejhiHw-QLIVP6PmOth1g7DKbRFrbNz7YGVdJvdOCdE6rOT4JctUY8X-wG4Pvl3G0HSC8eRET6zehoXdsA' },
  { id: 3, name: 'Gilded Solace', notes: 'Bergamot, White Tea, Musk', price: '₹17,800', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8UbFgszvLlOD3qB2S-VAlvc6N7BPUSJo78WN0PgMI9Z893Z_ulQoRlcxVSR3HCQIeUlK2hUgixO-EsdmueDkXAotj0x3l1ibs2acSzsV8GZBjyVVbjZt_8tvBIML62JaHdyb8rTNh7bfkdAtXB7efBqFPkiTbIzAaQbuex-EM59oR8P16Evn3jsBVs9GJStIAEC3ccfTMWa8ZU24NlD7IS0mFETlgrkw4FsCxrUjz7ZorkyUJMpM02kQ-ytGkaQU6YR0W60XtBg' },
  { id: 4, name: 'Abyssal Iris', notes: 'Iris Root, Leather, Sandalwood', price: '₹22,100', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApoNRQmSk8WsHuK74X3rlSjO4sc4iM1X3soQYQwFKu_3AjZWY7JqEPTbhfVio2xha-4xyOABLpzfWhnmc-HfHUtlZQcevmcNzRM63v70cFfdmvUX90bi8RfklquGJll8xWSb0jsqqFqe9w4bamk7D5H2oY-9Ax3qSizw9HrhUxNqz0wjXPo24Fz66ZU5q9td0go4vxrzzLvPnopgwGKAd2TaMJJW-I7M8D_tAGAhBrm5Zkkb_-98iIigNQYAbkSLF4zy4C3kJrwg' },
  { id: 5, name: "Eclat D'Or", notes: 'Golden Honey, Tobacco, Vanilla', price: '₹26,800', shifted: true, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGEDsywt5POnKgeIq_kf3sk3-ZaYeShxnsGOZluqPHcGIKj15FrCGx5zck5kRY9pX22J4seUIuDkmZ2ZE1MiDo2BRak1XnWC1gZRpSbzse1kMTTAxO8cp8BAe4V95vsSUiLhnfZppzdOhH5lVOqf0Nf6n4wb7x0a5aoiRjYuId87yvD_OEjT1sXQJQEuHYKPI7a6PkoVzd7-AN_GCiBVJwI-aSY0SYDyG5BlasIpCD1hKVes8uV1g6bvVH68ApHudCnLi8-ygh-g' },
  { id: 6, name: 'Lunar Dust', notes: 'Cold Spice, Moonflower, Cedar', price: '₹14,200', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJChZa2cod0_CNl5GWav2cjCRKnqUyWStruGQTKnCZIzREcMWAyhovU5Zb0il9-S3HmUc8yn4jXK-sLvswT26yWJNWiTvuJg1PZV4D0SmGtKTuPYw9SttZF59jmzXQZzZXMnyVgtnRHQqQj0YZ7OkGNp5HtXZNpV47ZBrBhNy-GCM5SkJi18gup2qoui5iz8GQKuvt0hHJQ6ji1UDecVj5varvV2a3ozBV60L5NojFpdSK9UYp1UKnn5caXxieO5X8v2bybuGEXA' },
];

export default function CollectionPage() {
  return (
    <Main>
      <CollectionHero>
        <HeroImageWrapper>
          <HeroImg src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeVf9GeTbUW8FsyuAetGf7YoEI17ekq8s4vl8gfWvuNzScdynfEuDloO7OU-wxkOd_X0SPY0tb8rX7bBsa9uLZBzk6yzLu6UhGVCkpUNkhhM0mnnr9toLYAQLmXUAudZlfZap44KBOY0nHtXH6Vr5zKlmUfqG8TmiNy87iw0ZE0WhFh5iwPbHKP0X48E-DX3pHjJtLu1mFGaWeWnfiRVGeBn3pMv5amVFhZPZPkPnc2DIK_12QDDvQ-49m2GkPrhSuFbKMi455yA" alt="Hero collection" />
          <HeroOverlay />
        </HeroImageWrapper>
        <HeroTextWrapper>
          <HeroTitle>Whispers of <br /><ColorHighlight>Elysian Gold</ColorHighlight></HeroTitle>
          <HeroDesc>Our collection is a curated alchemy of midnight blooms and ancient resins. Each vessel holds a secret, waiting for the warmth of the skin to speak.</HeroDesc>
        </HeroTextWrapper>
      </CollectionHero>

      <CategoryChips>
        <Chip active>All Fragrances</Chip>
        <Chip>Woody</Chip>
        <Chip>Floral</Chip>
        <Chip>Citrus</Chip>
        <Chip>Oriental</Chip>
      </CategoryChips>

      <ProductGrid>
        {products.map(product => (
          <ProductItem key={product.id} shifted={product.shifted}>
            <ImageWrapper>
              <ProductImage src={product.image} alt={product.name} />
              <WishlistBtn>
                <Heart size={20} color="#e9c349" fill={product.id === 1 ? "#e9c349" : "transparent"} />
              </WishlistBtn>
              <ActionOverlay>
                <Link href={`/product/${product.id}`} passHref style={{ width: '100%' }}>
                  <DiscoverBtn>Discover Scent</DiscoverBtn>
                </Link>
              </ActionOverlay>
            </ImageWrapper>
            <ProductMeta>
              <div>
                <ProductName>{product.name}</ProductName>
                <ProductNotes>{product.notes}</ProductNotes>
              </div>
              <ProductPrice>{product.price}</ProductPrice>
            </ProductMeta>
          </ProductItem>
        ))}
      </ProductGrid>

      <CTASection>
        <CTATitle>Craft Your Personal Scent Story</CTATitle>
        <CTADesc>Join our inner circle for exclusive access to limited alchemical releases and seasonal shadows.</CTADesc>
        <FormWrapper>
          <EmailInput type="email" placeholder="THE SECRET CODE (EMAIL)" />
          <SubscribeBtn>Subscribe</SubscribeBtn>
        </FormWrapper>
      </CTASection>

      <SideAnchors>
        <AnchorLine />
        <VerticalLink active href="#">Instagram</VerticalLink>
        <VerticalLink href="#">Journal</VerticalLink>
        <VerticalLink href="#">Archive</VerticalLink>
        <AnchorLine />
      </SideAnchors>
    </Main>
  );
}
